const express = require("express");
const authMiddleware = require("../middlewares/auth.middleware");
const rolebaseMiddleware = require("../middlewares/rolebase.middleware");
const {
  creatPayment,
  getPaymentDetailsForABooking,
} = require("../controllers/payment.controller");

const PaymantRouter = express.Router();

PaymantRouter.patch(
  "/payments/:bookingId",
  authMiddleware,
  rolebaseMiddleware("customer"),
  creatPayment
);

PaymantRouter.get(
  "/payments/:bookingId",
  authMiddleware,
  getPaymentDetailsForABooking
);

module.exports = PaymantRouter;
