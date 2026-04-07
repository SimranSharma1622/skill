const User = require('../models/User');

exports.register = async (req, res) => {
  try {
    const { name, email, password, skill } = req.body;
    const user = new User({ name, email, password, skill });
    await user.save();
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    // Simple direct check for "no auth needed" system
    const user = await User.findOne({ email, password });
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }
    // Return user object directly
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
