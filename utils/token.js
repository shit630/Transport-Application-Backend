const jwt = require("jsonwebtoken");
const generateToken = async (id, role) => {
  try {
    const token = await jwt.sign({ id, role }, process.env.JWT_SECRET, {
      expiresIn: "30d",
    });
    return token;
  } catch (error) {
    console.log(error.message);
  }
};

module.exports = generateToken;
