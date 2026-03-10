const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const eventController = require("../controllers/eventController");

router.get("/events", auth, eventController.getEvents);
router.post("/events", auth, eventController.createEvent);
router.put("/events/:id", auth, eventController.updateEvent);
router.delete("/events/:id", auth, eventController.deleteEvent);
router.post("/events/:id/register", auth, eventController.registerEvent);

module.exports = router;