const express = require("express");
const router = express.Router();

const { createEvent, getEvents } = require("../controllers/eventController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

// Only HOST can create event
router.post("/", protect, authorizeRoles("host", "admin"), createEvent);

// Anyone logged in can see events
router.get("/", protect, getEvents);

module.exports = router;