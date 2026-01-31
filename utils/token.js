const jwt = require("jsonwebtoken");
const SECRET = "jwt_secret_key";

exports.generateToken = (user) => {
  return jwt.sign(
    { id: user.id, role: user.role },
    SECRET,
    { expiresIn: "1d" }
  );
};

exports.verifyToken = (token) => jwt.verify(token, SECRET);
