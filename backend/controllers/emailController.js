const {
  getInboxMessages,
  getEmailById: getGmailEmailById,
  createAuthenticatedClient,
  isGmailQuotaError,
} = require("../services/gmailService");

const { classifyEmail } = require("../services/mlService");
const { analyzeInboxPage } = require("../services/inboxAnalysisService");
const {
  CATEGORIES,
  getAccountKey,
  getFeedback,
  applyFeedback,
  saveFeedback,
} = require("../services/feedbackService");

// ========================================
// GET ALL EMAILS
// ========================================

const getEmails = async (req, res) => {
  try {
    // Check Gmail login
    if (!req.session.tokens) {
      return res.status(401).json({
        message: "Please connect your Gmail account first.",
      });
    }

    // Create authenticated Gmail client
    const oauth2Client = createAuthenticatedClient(req.session.tokens);

    // Get Gmail messages
    const limit = Math.min(Math.max(Number(req.query.limit) || 10, 1), 10);
    const accountKey = getAccountKey(req.session.tokens);
    const page = await getInboxMessages(oauth2Client, {
      pageToken: req.query.pageToken,
      maxResults: limit,
      accountKey,
    });
    const classifiedMessages = await analyzeInboxPage(page.emails, accountKey);

    res.json({
      emails: classifiedMessages,
      nextPageToken: page.nextPageToken,
      resultSizeEstimate: page.resultSizeEstimate,
    });
  } catch (error) {
    console.error("Gmail API Error:", error);

    res.status(isGmailQuotaError(error) ? 429 : 500).json({
      message: isGmailQuotaError(error)
        ? "Gmail reached its short-term usage limit. Wait a minute before refreshing."
        : "Unable to fetch Gmail messages.",
    });
  }
};

// ========================================
// GET ONE EMAIL BY ID
// ========================================

const getEmailById = async (req, res) => {
  try {
    // Check Gmail login
    if (!req.session.tokens) {
      return res.status(401).json({
        message: "Please connect your Gmail account first.",
      });
    }

    // Create authenticated Gmail client
    const oauth2Client = createAuthenticatedClient(req.session.tokens);

    // ----------------------------------------
    // Get full email using gmailService
    // ----------------------------------------

    const email = await getGmailEmailById(oauth2Client, req.params.id);

    // ----------------------------------------
    // AI CLASSIFICATION
    // ----------------------------------------

    const emailText = `
      Subject: ${email.subject || ""}
      From: ${email.sender || ""}

      ${email.body || email.snippet || ""}
    `;

    let prediction = {
      category: "Unclassified",
      confidence: 0,
    };

    try {
      prediction = await classifyEmail(emailText);
    } catch (mlError) {
      console.error(`ML classification failed for email ${email.id}:`, mlError);
    }

    // ----------------------------------------
    // SEND EMAIL + AI DATA
    // ----------------------------------------

    const accountKey = getAccountKey(req.session.tokens);
    const analysis = applyFeedback(prediction, getFeedback(accountKey, email.id, email.sender));

    res.json({
      id: email.id,
      threadId: email.threadId,

      sender: email.sender,
      recipient: email.recipient,
      subject: email.subject,
      date: email.date,

      // Preview
      snippet: email.snippet,

      // Full email content
      body: email.body,

      // HTML email content
      bodyHtml: email.bodyHtml,

      // Indicates whether HTML was found
      bodyType: email.bodyType,

      // AI classification
      category: analysis.category,
      confidence: Number(analysis.confidence) || 0,
      probabilities: analysis.probabilities || {},
      modelVersion: analysis.modelVersion || "N/A",
      feedback: analysis.feedback,
    });
  } catch (error) {
    console.error("Gmail Email Error:", error);

    res.status(500).json({
      message: "Unable to fetch email.",
    });
  }
};

const saveEmailFeedback = async (req, res) => {
  try {
    if (!req.session.tokens) {
      return res.status(401).json({ message: "Please connect your Gmail account first." });
    }

    const { category, applyToSender = true } = req.body || {};
    if (!CATEGORIES.has(category)) {
      return res.status(400).json({ message: "Choose a valid email category." });
    }

    const oauth2Client = createAuthenticatedClient(req.session.tokens);
    const email = await getGmailEmailById(oauth2Client, req.params.id);
    const originalPrediction = await classifyEmail(
      `Subject: ${email.subject || ""}\nFrom: ${email.sender || ""}\n${email.body || email.snippet || ""}`,
    );
    const record = saveFeedback({
      accountKey: getAccountKey(req.session.tokens),
      messageId: email.id,
      sender: email.sender,
      category,
      applyToSender: Boolean(applyToSender),
      originalCategory: originalPrediction.category,
    });

    res.json({ feedback: record, message: "Thanks. Your category feedback has been saved." });
  } catch (error) {
    console.error("Email feedback error:", error);
    res.status(400).json({ message: error.message || "Unable to save category feedback." });
  }
};

// ========================================
// EXPORT
// ========================================

module.exports = {
  getEmails,
  getEmailById,
  saveEmailFeedback,
};
