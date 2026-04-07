const User = require('../models/User');

exports.getUsers = async (req, res) => {
  try {
    const currentUserId = req.query.currentUserId; // Simple approach, can use auth middleware to get from token
    const users = await User.find({ _id: { $ne: currentUserId } }).select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
