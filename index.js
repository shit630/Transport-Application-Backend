require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const cookieParser = require("cookie-parser");
const AuthRouter = require("./routes/auth.route");
const UserRouter = require("./routes/user.route");
const BookingRouter = require("./routes/booking.route");
const PaymantRouter = require("./routes/payment.route");
const port = process.env.PORT || 8080;

const app = express();

app.use(cors());

app.use(express.json());
app.use(cookieParser());

connectDB();

app.use("/api/auth", AuthRouter);
app.use("/api", UserRouter);

app.use("/api", BookingRouter);

app.use("/api", PaymantRouter);

app.listen(port, () => {
  console.log(`Sever run on port ${port}`);
});
