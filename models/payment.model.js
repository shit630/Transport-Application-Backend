const mongoose = require("mongoose");

const PaymentSchema = new mongoose.Schema(
  {
    bookingId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "Booking",
    },
    amount: {
      type: Number,
      required: [true, "Please add a payment amount"],
    },
    status: {
      type: String,
      required: true,
      enum: ["pending", "paid"],
      default: "pending",
    },
  },
  { timestamps: true }
);

const PaymentModel = mongoose.model("Payment", PaymentSchema);

module.exports = PaymentModel;
