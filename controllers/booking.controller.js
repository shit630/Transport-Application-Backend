const BookingModel = require("../models/booking.model");
const PaymentModel = require("../models/payment.model");
const UserModel = require("../models/user.model");

const createBooking = async (req, res) => {
  try {
    const { pickupLocation, dropLocation, transporterId } = req.body;
    const customerId = req.user.id;
    if (!pickupLocation || !dropLocation || !transporterId) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }
    let transporter;
    if (transporterId) {
      transporter = await UserModel.findById(transporterId);
    }
    if (transporter && transporter.role !== "transporter") {
      return res.status(400).json({
        success: false,
        message: "TansporterId does not belong to a transporter",
      });
    }
    const booking = await BookingModel.create({
      customerId,
      pickupLocation,
      dropLocation,
      transporterId: transporterId,
      status: "assigned",
    });
    if (transporter) {
      await PaymentModel.create({
        bookingId: booking._id,
        amount: 0,
        status: "pending",
      });
    }
    res.status(201).json({
      success: true,
      booking,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

const updateBooking = async (req, res) => {
  try {
    const { status } = req.body;
    if (status !== "completed") {
      return res.status(400).json({
        success: false,
        message: "Invalid status value",
      });
    }
    const bookingId = req.params.id;
    const transporterId = req.user.id;
    const transporter = await UserModel.findById(transporterId);
    const booking = await BookingModel.findById(bookingId);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    if (
      !transporter ||
      transporter.role !== "transporter" ||
      booking.transporterId.toString() !== transporterId
    ) {
      return res.status(403).json({
        success: false,
        message: "Forbidden: Only assigned transporters can update bookings",
      });
    }

    if (booking.status === "assigned" && status === "completed") {
      const payment = await PaymentModel.findOne({ bookingId: booking._id });
      if (booking.transporterId.toString() !== transporterId) {
        return res.status(403).json({
          success: false,
          message: "Forbidden: You are not assigned to this booking",
        });
      } else if (payment.status !== "paid") {
        return res.status(400).json({
          success: false,
          message: "Payment is not completed yet",
        });
      }
      booking.status = status;
    }
    await booking.save();
    res.status(200).json({
      success: true,
      booking,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

const getAllBookings = async (req, res) => {
  try {
    let { page = 1, limit = 10 } = req.query;
    const query = {};

    if (req.user.role === "customer") {
      query.customerId = req.user.id;
    } else if (req.user.role === "transporter") {
      query.transporterId = req.user.id;
    }
    page = parseInt(page);
    limit = parseInt(limit);
    const skippedItems = (page - 1) * limit;
    const totalBookings = await BookingModel.countDocuments(query);
    const bookings = await BookingModel.find(query)
      .populate("customerId transporterId", "name email")
      .select("-password")
      .sort({ createdAt: -1 })
      .skip(skippedItems)
      .limit(limit);
    res.status(200).json({
      success: true,
      totalBookings,
      bookings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

module.exports = { createBooking, updateBooking, getAllBookings };
