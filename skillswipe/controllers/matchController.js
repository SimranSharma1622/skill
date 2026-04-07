const Match = require('../models/Match');

exports.getMatches = async (req, res) => {
  try {
    const userId = req.params.userId;
    const matches = await Match.find({ users: userId }).populate('users', 'name skill email');
    
    // Transform to return the OTHER user's info directly
    const formattedMatches = matches.map(m => {
      const otherUser = m.users.find(u => u._id.toString() !== userId);
      return {
        _id: m._id,
        userId: otherUser._id,
        name: otherUser.name,
        skill: m.skill, // use the skill they matched on
        email: otherUser.email
      };
    });
    
    res.json(formattedMatches);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
