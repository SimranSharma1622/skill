const Like = require('../models/Like');
const Match = require('../models/Match');

exports.likeUser = async (req, res) => {
  try {
    const { userId, likedUserId, skill } = req.body;
    
    // Save like
    const like = new Like({ userId, likedUserId, skill });
    await like.save();
    
    // Check if reverse like exists (any skill)
    const reverseLike = await Like.findOne({
      userId: likedUserId,
      likedUserId: userId
    });
    
    let match = false;
    let matchData = null;
    
    if (reverseLike) {
      match = true;
      // In a match, both users want to swap their specific skills.
      // We'll record a combined match entry.
      matchData = new Match({
        users: [userId, likedUserId],
        skill: `${reverseLike.skill} ↔ ${skill}` 
      });
      await matchData.save();
    }
    
    res.json({ match, data: matchData });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
