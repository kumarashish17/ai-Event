const mongoose = require("mongoose");

const submissionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  problem: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Problem"
  },

  event: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Event"
  },

  code: String,

  language: {
    type: String,
    enum: ["cpp", "javascript", "python"]
  },

  status: {
    type: String,
    enum: ["pending", "running", "accepted", "wrong", "error"],
    default: "pending"
  },

  output: String,

  executionTime: Number,

  score: {
    type: Number,
    default: 0
  }

}, { timestamps: true });

module.exports = mongoose.model("Submission", submissionSchema);