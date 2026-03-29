const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },

  description: String,

  type: {
    type: String,
    enum: ["coding", "quiz", "hackathon"],
    required: true
  },

  status: {
    type: String,
    enum: ["upcoming", "ongoing", "completed"],
    default: "upcoming"
  },

  startTime: {
    type: Date,
    required: true
  },

  endTime: {
    type: Date,
    required: true
  },

  duration: Number, // in minutes

  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  participants: [
    {
      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
      },
      joinedAt: {
        type: Date,
        default: Date.now
      }
    }
  ],

  problems: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Problem"
    }
  ],

  maxParticipants: {
    type: Number,
    default: 1000
  },

  isPrivate: {
    type: Boolean,
    default: false
  },

  accessCode: String, // for private events

  leaderboard: [
    {
      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
      },
      score: {
        type: Number,
        default: 0
      },
      rank: Number
    }
  ]

}, { timestamps: true });

module.exports = mongoose.model("Event", eventSchema);