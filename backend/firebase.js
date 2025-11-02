// firebase.js
const admin = require('firebase-admin');
const path = require('path');

// Load the service account key
const serviceAccount = require(path.join(__dirname, 'serviceAccountKey.json')); 
// 👆 rename your downloaded file to serviceAccountKey.json and place it in backend/

// Initialize Firebase Admin SDK
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

// Export Firestore
const db = admin.firestore();

module.exports = { db };
