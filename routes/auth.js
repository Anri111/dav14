const express = require("express");
const bcrypt = require("bcrypt");
const User = require("../models/User");
const upload = require("../middleware/upload");

const router = express.Router();

router.post(
  "/register",
  upload.single("avatar"),
  async (req, res) => {
    try {
      const { username, email, password } = req.body;

      const hashedPassword = await bcrypt.hash(password, 10);

      const user = await User.create({
        username,
        email,
        password: hashedPassword,
        avatar: req.file?.path || "",
        avatarPublicId: req.file?.filename || "",
      });

      res.status(201).json(user);
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  }
);

module.exports = router;