const UserModel = require("../models/user.model");

const getUserById = async (req, res) => {
  try {
    // console.log(req.user.id);
    const id = req.params.id;
    const user = await UserModel.findById(id).select("-password");
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};
module.exports = { getUserById };
