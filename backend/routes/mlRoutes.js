const express = require("express");
const { classifyEmail } = require("../services/mlService");

const router = express.Router();

router.post("/test", async (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({
        message: "Email text is required",
      });
    }

    const result = await classifyEmail(text);

    res.json(result);

  } catch (error) {
    console.error("ML test error:", error);

    res.status(500).json({
      message: "ML classification failed",
    });
  }
});

module.exports = router;