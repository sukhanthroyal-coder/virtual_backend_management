const { v4: uuidv4 } = require("uuid");
const { events } = require("../models/dataStore");

const createEvent = (req, res) => {
  const { title, date, time, description } = req.body;

  const event = {
    id: uuidv4(),
    title,
    date,
    time,
    description,
    participants: []
  };

  events.push(event);
  res.json(event);
};

const getEvents = (req, res) => {
  res.json(events);
};

const updateEvent = (req, res) => {
  const event = events.find(e => e.id === req.params.id);

  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }

  Object.assign(event, req.body);
  res.json(event);
};

const deleteEvent = (req, res) => {
  const index = events.findIndex(e => e.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "Event not found" });
  }

  events.splice(index, 1);
  res.json({ message: "Event deleted" });
};

const registerEvent = (req, res) => {
  const event = events.find(e => e.id === req.params.id);

  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }

  event.participants.push(req.user.id);
  res.json({ message: "Registered successfully" });
};

module.exports = {
  createEvent,
  getEvents,
  updateEvent,
  deleteEvent,
  registerEvent
};