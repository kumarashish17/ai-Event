const Submission = require("../models/Submission");
const asyncHandler = require("../utils/asyncHandler");
const submissionQueue = require("../queues/submissionQueue");

exports.submitCode = asyncHandler(async (req, res) => {
  const { problemId, code, language, eventId } = req.body;

  const submission = await Submission.create({
    user: req.user._id,
    problem: problemId,
    event: eventId,
    code,
    language
  });

  // Push to queue
  await submissionQueue.add("execute", {
    submissionId: submission._id
  });

  res.status(201).json({
    message: "Submission received",
    submissionId: submission._id
  });
});