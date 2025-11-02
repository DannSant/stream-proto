// routes/streams.js
const express = require('express');
const router = express.Router();
const { getStreams, createStream, deleteStream, streamStarted, streamStopped, getStreamKey, regenerateStreamKey } = require('../controllers/streamsController');

// stream
router.get('/', getStreams);
router.post('/', createStream);
router.delete('/:id', deleteStream);

//live
router.post('/live/start', streamStarted);
router.post('/live/stop', streamStopped);

//keys
router.get("/key", getStreamKey);
router.post("/key", regenerateStreamKey);

module.exports = router;
