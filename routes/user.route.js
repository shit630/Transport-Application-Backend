const express = require("express");
const authMiddleware = require("../middlewares/auth.middleware");
const { getUserById } = require("../controllers/user.controller");

const UserRouter = express.Router();

UserRouter.get("/users/:id", authMiddleware, getUserById);

module.exports = UserRouter;
