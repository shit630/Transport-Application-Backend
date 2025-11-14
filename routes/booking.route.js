const express = require("express");
const authMiddleware = require("../middlewares/auth.middleware");
const rolebaseMiddleware = require("../middlewares/rolebase.middleware");
const {
  createBooking,
  updateBooking,
  getAllBookings,
} = require("../controllers/booking.controller");

const BookingRouter = express.Router();

BookingRouter.post(
  "/bookings",
  authMiddleware,
  rolebaseMiddleware("customer"),
  createBooking
);

BookingRouter.patch(
  "/bookings/:id",
  authMiddleware,
  rolebaseMiddleware("transporter"),
  updateBooking
);

BookingRouter.get(
  "/bookings",
  authMiddleware,
  rolebaseMiddleware("customer", "transporter"),
  getAllBookings
);

module.exports = BookingRouter;
