const User = require("../Model/userModel");
const { hashPassword, comparePassword } = require("../utils/hash");
const { generateToken } = require("../utils/token");

exports.signup = (req, res) => {
  const { name, email, password } = req.body;
  User.createUser(
    [name, email, hashPassword(password), "user"],
    err => {
      if (err) return res.status(500).json(err);
      res.json({ message: "User registered" });
    }
  );
};

exports.login = (req, res) => {
  const { email, password } = req.body;
  User.findUserByEmail(email, (err, data) => {
    if (!data.length)
      return res.status(401).json({ message: "User doesn't exist" });

    const user = data[0];
    if (!comparePassword(password, user.password))
      return res.status(401).json({ message: "Invalid password" });

    res.json({ token: generateToken(user) });
  });
};
