const admin = require("firebase-admin");
const db = admin.firestore();
const { nanoid } = require("nanoid");

exports.registerUser = async (req, res) => {
  try {
    const { email, password, displayName } = req.body;
    if (!email || !password || !displayName)
      return res.status(400).json({ error: "Missing required fields" });

    // 1️⃣ Create Firebase Auth user
    const userRecord = await admin.auth().createUser({
      email,
      password,
      displayName,
    });

    const userId = userRecord.uid;
    const streamKey = nanoid(12);

    // 2️⃣ Create a new stream document
    const streamDocRef = db.collection("streams").doc(streamKey);
    await streamDocRef.set({
      key: streamKey,
      title: `${displayName}'s Stream`,
      userId,
      live: false,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    // 3️⃣ Create user document with reference
    await db.collection("users").doc(userId).set({
      displayName,
      email,
      streamRef: streamDocRef.path,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    res.status(201).json({
      message: "User registered successfully",
      userId,
      streamKey,
    });
  } catch (error) {
    console.error("Error registering user:", error);
    res.status(500).json({ error: error.message });
  }
};

exports.loginUser = async (req, res) => {
  try {
    const { idToken } = req.body;
    if (!idToken) return res.status(400).json({ error: "Missing ID token" });

    // Verify token with Firebase Admin SDK
    const decoded = await admin.auth().verifyIdToken(idToken);
    const userId = decoded.uid;

    // Get user data from Firestore
    const userDoc = await db.collection("users").doc(userId).get();
    if (!userDoc.exists) {
      return res.status(404).json({ error: "User not found" });
    }

    const userData = userDoc.data();

    res.status(200).json({
      message: "Login successful",
      userId,
      user: {
        displayName: userData.displayName,
        email: userData.email,
        streamRef: userData.streamRef,
      },
    });
  } catch (error) {
    console.error("Error verifying ID token:", error);
    res.status(401).json({ error: "Invalid or expired token" });
  }
};

