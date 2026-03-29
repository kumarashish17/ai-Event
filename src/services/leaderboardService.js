const Event = require("../models/Event");

exports.updateLeaderboard = async (eventId, userId, score) => {
  const event = await Event.findById(eventId);

  let userEntry = event.leaderboard.find(
    (e) => e.user.toString() === userId.toString()
  );

  if (userEntry) {
    userEntry.score += score;
  } else {
    event.leaderboard.push({
      user: userId,
      score
    });
  }

  // Sort leaderboard
  event.leaderboard.sort((a, b) => b.score - a.score);

  // Assign ranks
  event.leaderboard.forEach((entry, index) => {
    entry.rank = index + 1;
  });

  await event.save();
};
