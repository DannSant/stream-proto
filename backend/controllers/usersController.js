const { db } = require('../firebase');

const { verifyUser } = require('../middleware/verifyUser');

//PUT /api/users
async function updateUser(req, res) {
  const { userId, newDisplayName } = req.body;
  try {
    await db.collection('users').doc(userId).update({
      displayName: newDisplayName
    });
    res.status(200).send({ message: 'User updated successfully.' });
  } catch (error) {
    console.error('Error updating user:', error);
    res.status(500).send({ error: 'Failed to update user.' });
  }
}

// Exporting the controller functions
module.exports = {
  updateUser,
};