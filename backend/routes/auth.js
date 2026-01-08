const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const User = require("../models/User"); // make sure this path is correct

// SIGNUP
router.post("/signup", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const exists = await User.findOne({ email });
    if (exists) {
      return res.json({ msg: "ACCOUNT_EXISTS" });
    }

    const hash = await bcrypt.hash(password, 10);
    await User.create({ username, email, password: hash });

    res.json({ msg: "SIGNUP_SUCCESS" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "SERVER_ERROR" });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.json({ msg: "INVALID_CREDENTIALS" });
    }

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) {
      return res.json({ msg: "INVALID_CREDENTIALS" });
    }

    res.json({ msg: "LOGIN_SUCCESS" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "SERVER_ERROR" });
  }
});

module.exports = router;

