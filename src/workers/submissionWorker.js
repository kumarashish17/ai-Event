const { Worker } = require("bullmq");
const Submission = require("../models/Submission");
const Problem = require("../models/Problem");
const runCode = require("../utils/codeRunner");
const { updateLeaderboard } = require("../services/leaderboardService");
const { reviewCode } = require("../services/aiService");

const worker = new Worker(
  "submissions",
  async (job) => {
    const { submissionId } = job.data;

    const submission = await Submission.findById(submissionId);
    if (!submission) throw new Error("Submission not found");

    const problem = await Problem.findById(submission.problem);
    if (!problem) throw new Error("Problem not found");

    submission.status = "running";
    await submission.save();

    let passed = true;

    for (let testCase of problem.testCases) {
      const output = await runCode(submission.code, testCase.input);

      if (output.trim() !== testCase.output.trim()) {
        passed = false;
        break;
      }
    }

    // ✅ cheating detection (correct place)
    const previousSubs = await Submission.find({
      problem: submission.problem
    });

    for (let sub of previousSubs) {
      if (
        sub.code === submission.code &&
        sub.user.toString() !== submission.user.toString()
      ) {
        submission.status = "cheating";
        submission.score = 0;
        await submission.save();
        return; // stop further processing
      }
    }

    submission.status = passed ? "accepted" : "wrong";
    submission.score = passed ? 100 : 0;

    // AI feedback
    const feedback = await reviewCode(submission.code);
    submission.aiFeedback = feedback;

    await submission.save();

    if (passed) {
      await updateLeaderboard(
        submission.event,
        submission.user,
        100
      );
    }
  },
  {
    connection: {
      host: "127.0.0.1",
      port: 6379,
    },
  }
);

console.log("Worker running...");