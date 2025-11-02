// controllers/streamsController.js
const { db } = require('../firebase');
const { nanoid } = require('nanoid');
const { verifyUser } = require('../middleware/verifyUser');

// Reference to Firestore collection
const streamsRef = db.collection('streams');

// 📄 GET /api/streams
async function getStreams(req, res) {
  try {
    const { live } = req.query;
    let query = streamsRef;

    if (live === 'true') {
      query = query.where('live', '==', true);
    }

    const snapshot = await query.get();
    const streams = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(streams);
  } catch (err) {
    console.error('Error fetching streams:', err);
    res.status(500).json({ error: 'Failed to fetch streams' });
  }
}

// ➕ POST /api/streams
async function createStream(req, res) {
  try {
    const { title = 'Untitled Stream', meta = {} } = req.body;
    const key = nanoid(12);

    const newStream = {
      key,
      title,
      meta,
      live: false,
      createdAt: new Date().toISOString(),
    };

    const docRef = await streamsRef.add(newStream);
    res.status(201).json({ id: docRef.id, ...newStream });
  } catch (err) {
    console.error('Error creating stream:', err);
    res.status(500).json({ error: 'Failed to create stream' });
  }
}

// 🗑️ DELETE /api/streams/:id
async function deleteStream(req, res) {
  try {
    const id = req.params.id;
    await streamsRef.doc(id).delete();
    res.json({ ok: true });
  } catch (err) {
    console.error('Error deleting stream:', err);
    res.status(500).json({ error: 'Failed to delete stream' });
  }
}

// GET /api/streams/key
async function getStreamKey(req, res) {
  const userId = await verifyUser(req, res);
  if (!userId) return;

  try {
    const userDoc = await db.collection("users").doc(userId).get();
    if (!userDoc.exists)
      return res.status(404).json({ error: "User not found" });

    const { streamRef } = userDoc.data();
    const streamDoc = await db.doc(streamRef).get();

    if (!streamDoc.exists)
      return res.status(404).json({ error: "Stream not found" });

    res.json({ key: streamDoc.data().key });
  } catch (error) {
    console.error("Error fetching stream key:", error);
    res.status(500).json({ error: error.message });
  }
};

// POST /api/streams/key (regenerate)
async function regenerateStreamKey(req, res){
  const userId = await verifyUser(req, res);
  if (!userId) return;

  try {
    const userDoc = await db.collection("users").doc(userId).get();
    if (!userDoc.exists)
      return res.status(404).json({ error: "User not found" });

    const { streamRef } = userDoc.data();
    const streamDoc = db.doc(streamRef);

    const newKey = nanoid(12);

    await streamDoc.update({ key: newKey });
    res.json({ message: "Stream key regenerated successfully", key: newKey });
  } catch (error) {
    console.error("Error regenerating stream key:", error);
    res.status(500).json({ error: error.message });
  }
};

// 🔴 Stream starts (called by Nginx)
async function streamStarted(req, res) {
  try {
    const streamKey = req.body.name;
    console.log(`body: ${JSON.stringify(req.body)}`);
    const snapshot = await streamsRef.where('key', '==', streamKey).limit(1).get();
    if (snapshot.empty) return res.status(404).send('Stream not found');

    const doc = snapshot.docs[0];
    await doc.ref.update({ live: true });
    console.log(`🔴 Stream started: ${streamKey}`);
    res.sendStatus(200);
  } catch (err) {
    console.error('Error marking stream live:', err);
    res.sendStatus(500);
  }
}

// ⚪ Stream stops
async function streamStopped(req, res) {
  try {
    const streamKey = req.body.name;
    const snapshot = await streamsRef.where('key', '==', streamKey).limit(1).get();
    if (snapshot.empty) return res.status(404).send('Stream not found');

    const doc = snapshot.docs[0];
    await doc.ref.update({ live: false });
    console.log(`⚪ Stream stopped: ${streamKey}`);
    res.sendStatus(200);
  } catch (err) {
    console.error('Error marking stream offline:', err);
    res.sendStatus(500);
  }
}


module.exports = {
  getStreams,
  createStream,
  deleteStream,
  streamStarted,
  streamStopped,
  getStreamKey,
  regenerateStreamKey
};
