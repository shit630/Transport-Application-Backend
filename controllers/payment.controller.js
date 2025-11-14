const PaymentModel = require("../models/payment.model");

const creatPayment = async (req, res) => {
  try {
    const { id } = req.params;

    let payment = await PaymentModel.findById(id).populate("bookingId");
    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Payment not found",
      });
    }

    if (payment.bookingId.customerId.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to make this payment",
      });
    }
    payment.status = "paid";
    const updatedPayment = await payment.save();
    res.status(200).json({
      success: true,
      payment: updatedPayment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

const getPaymentDetailsForABooking = async (req, res) => {
  try {
    const { bookingId } = req.params;
    const payment = await PaymentModel.findOne({ bookingId }).populate(
      "bookingId",
      "customerId transporterId status"
    );
    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Payment not found for this booking",
      });
    }
    const booking = payment.bookingId;
    if (
      booking.customerId.toString() !== req.user.id &&
      booking.transporterId.toString() !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to view this payment",
      });
    }
    res.status(200).json({
      success: true,
      payment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

module.exports = { creatPayment, getPaymentDetailsForABooking };
