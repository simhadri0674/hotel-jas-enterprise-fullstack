
const mongoose = require("mongoose");

const ReservationSchema = new mongoose.Schema({
  name: String,
  date: String,
  guests: Number,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Reservation", ReservationSchema);
