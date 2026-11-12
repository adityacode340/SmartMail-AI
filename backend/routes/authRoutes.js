const express = require("express");
const { google } = require("googleapis");

const oauth2Client = require("../config/googleAuth");

const router = express.Router();

// ========================================
// GOOGLE LOGIN
// ========================================

router.get("/google", (req, res) => {
  const authUrl = oauth2Client.generateAuthUrl({
    access_type: "offline",
    prompt: "consent",

    scope: [
      "https://www.googleapis.com/auth/gmail.readonly",
      "openid",
      "https://www.googleapis.com/auth/userinfo.email",
      "https://www.googleapis.com/auth/userinfo.profile",
    ],
  });

  res.redirect(authUrl);
});

// ========================================
// GOOGLE CALLBACK
// ========================================

router.get("/google/callback", async (req, res) => {
  try {
    const { code } = req.query;

    if (!code) {
      return res.status(400).json({
        message: "Google authorization code is missing.",
      });
    }

    const { tokens } = await oauth2Client.getToken(code);

    oauth2Client.setCredentials(tokens);

    // Save Gmail + Google authentication
    // information in the current session.
    req.session.tokens = tokens;

    res.redirect("http://localhost:5173/dashboard");
  } catch (error) {
    console.error("Google OAuth Error:", error);

    res.status(500).json({
      message: "Google authentication failed",
    });
  }
});

// ========================================
// GET GOOGLE PROFILE
// ========================================

router.get("/profile", async (req, res) => {
  try {
    if (!req.session.tokens) {
      return res.status(401).json({
        message: "Please connect your Gmail account first.",
      });
    }

    const client = new google.auth.OAuth2();

    client.setCredentials(req.session.tokens);

    const oauth2 = google.oauth2({
      version: "v2",
      auth: client,
    });

    const response = await oauth2.userinfo.get();

    const profile = response.data;

    res.json({
      id: profile.id || "",
      name: profile.name || "Gmail User",
      email: profile.email || "",
      picture: profile.picture || "",
      verifiedEmail: profile.verified_email || false,
    });
  } catch (error) {
    console.error("Google Profile Error:", error);

    res.status(500).json({
      message: "Unable to fetch Google profile.",
    });
  }
});

router.get("/logout", (req, res) => {
  req.session.destroy((error) => {
    if (error) {
      console.error("Logout Error:", error);

      return res.status(500).json({
        message: "Unable to logout.",
      });
    }

    res.clearCookie("connect.sid");

    res.json({
      message: "Logged out successfully.",
    });
  });
});

module.exports = router;
