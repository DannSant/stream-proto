// server.js
const path = require('path');
const express = require('express');
const cors = require('cors');

const { db } = require('./firebase');

const app = express();
app.use(cors());
app.use(express.json());

const bodyParser = require('body-parser');
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

//Add streams routes
const streamRoutes = require('./routes/streams');
app.use('/api/streams', streamRoutes);

//Add auth routes
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

//Add users routes
const usersRoutes = require('./routes/users');
app.use('/api/users', usersRoutes);

// serve a tiny static dashboard / player
app.use('/', express.static(path.join(__dirname, '..', 'player')));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Streaming Backend V0.0.1b running: http://localhost:${PORT}`));

(async () => {
  const testDoc = db.collection('test').doc('ping');
  await testDoc.set({ time: new Date().toISOString() });
  console.log('✅ Firestore connected and test document written!');
})();
