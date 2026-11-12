const express = require("express");

const {
  getEmails,
  getEmailById,
  saveEmailFeedback,
} = require("../controllers/emailController");

const router = express.Router();

// Get all emails
router.get("/", getEmails);

// Get one email
router.get("/:id", getEmailById);
router.post("/:id/feedback", saveEmailFeedback);

module.exports = router;
