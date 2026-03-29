const Event = require("../models/Event");
const asyncHandler = require("../utils/asyncHandler");

// Create Event (HOST ONLY)
exports.createEvent = asyncHandler(async (req, res) => {
  const { title, description, type, startTime, endTime } = req.body;

  const event = await Event.create({
    title,
    description,
    type,
    startTime,
    endTime,
    createdBy: req.user._id
  });

  res.status(201).json(event);
});

// Get All Events
exports.getEvents = asyncHandler(async (req, res) => {
  const events = await Event.find().populate("createdBy", "name email");
  res.json(events);
});

exports.joinEvent = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id);

  if (!event) throw new Error("Event not found");

  // Check already joined
  const alreadyJoined = event.participants.find(
    p => p.user.toString() === req.user._id.toString()
  );

  if (alreadyJoined) {
    throw new Error("Already joined");
  }

  event.participants.push({ user: req.user._id });

  await event.save();

  res.json({ message: "Joined successfully" });
});