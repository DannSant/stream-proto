import admin from "firebase-admin";

// Middleware helper: verify token and return userId
export async function verifyUser(req, res) {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer "))
        return res.status(401).json({ error: "Missing or invalid token" });

    const idToken = authHeader.split("Bearer ")[1];

    try {
        const decoded = await admin.auth().verifyIdToken(idToken);
        return decoded.uid;
    } catch (err) {
        console.log('verifyIdToken error:', err);
        res.status(401).json({ error: "Invalid or expired token" });
        return null;
    }
}