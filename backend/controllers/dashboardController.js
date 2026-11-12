const {
  getDashboardGmailStats,
  getInboxMessages,
  createAuthenticatedClient,
  isGmailQuotaError,
} = require("../services/gmailService");
const { getAccountKey } = require("../services/feedbackService");
const { analyzeInboxPage } = require("../services/inboxAnalysisService");

// ========================================
// GET DASHBOARD DATA
// ========================================

const getDashboard = async (req, res) => {
  try {
    // Check Gmail login
    if (!req.session.tokens) {
      return res.status(401).json({
        message: "Please connect your Gmail account first.",
      });
    }

    // Create authenticated Gmail client
    const oauth2Client = createAuthenticatedClient(req.session.tokens);

    // ========================================
    // 1. GET GMAIL STATISTICS
    // ========================================

    const gmailStats = await getDashboardGmailStats(oauth2Client);

    // ========================================
    // 2. GET RECENT EMAILS FOR AI ANALYSIS
    // ========================================

    const categoryCounts = {};
    const accountKey = getAccountKey(req.session.tokens);
    let totalEmails = 0;
    let analyzedEmails = 0;
    const recentEmails = [];
    const confidenceBands = { high: 0, medium: 0, low: 0 };
    const weeklyActivity = { Mon: 0, Tue: 0, Wed: 0, Thu: 0, Fri: 0, Sat: 0, Sun: 0 };
    const weekStart = new Date();
    weekStart.setDate(weekStart.getDate() - 7);

    // Dashboard summarizes a recent sample instead of loading the whole mailbox.
    const page = await getInboxMessages(oauth2Client, { maxResults: 10, accountKey });
    const classifiedPage = await analyzeInboxPage(page.emails, accountKey);
    totalEmails = page.resultSizeEstimate || classifiedPage.length;
    const analyzedSampleSize = classifiedPage.length;

    classifiedPage.forEach((email) => {
      const category = email.category || "Unclassified";
      categoryCounts[category] = (categoryCounts[category] || 0) + 1;
      if (category !== "Unclassified") {
        analyzedEmails += 1;
        const confidence = Number(email.confidence) || 0;
        if (confidence >= 80) confidenceBands.high += 1;
        else if (confidence >= 50) confidenceBands.medium += 1;
        else confidenceBands.low += 1;
      }

      const receivedAt = new Date(email.date);
      if (!Number.isNaN(receivedAt.getTime()) && receivedAt >= weekStart) {
        const weekday = receivedAt.toLocaleDateString("en-US", { weekday: "short" });
        if (weeklyActivity[weekday] !== undefined) weeklyActivity[weekday] += 1;
      }
    });

    recentEmails.push(...classifiedPage.slice(0, 5));

    // ========================================
    // 4. CALCULATE CATEGORY DISTRIBUTION
    // ========================================

    const categories = Object.entries(categoryCounts).map(
      ([name, count]) => ({
        name,
        count,
        percentage:
          analyzedSampleSize > 0
            ? Math.round((count / analyzedSampleSize) * 100)
            : 0,
      }),
    );

    // ========================================
    // 5. SEND DASHBOARD DATA
    // ========================================

    res.json({
      statistics: {
        totalEmails,

        analyzedEmails: analyzedEmails,

        spamEmails: gmailStats.spamEmails,

        unreadEmails: gmailStats.unreadEmails,

        importantEmails: gmailStats.importantEmails,
      },

      categories,
      confidenceBands,
      weeklyActivity,

      recentEmails,
    });
  } catch (error) {
    const status = Number(error.code || error.response?.status) || null;
    const quotaExceeded = isGmailQuotaError(error);
    console.error("Dashboard API Error:", {
      status,
      message: error.message,
      details: error.response?.data?.error?.message,
    });

    const message = quotaExceeded
      ? "Gmail reached its short-term usage limit. Wait a minute before refreshing; SmartMail will reuse recent email data to reduce repeat requests."
      : status === 401
      ? "Your Gmail authorization expired. Reconnect your Gmail account and try again."
      : status === 403
        ? "Google denied access to Gmail. Reconnect your account and approve the requested Gmail access. If this continues, check the backend log for the Google error details."
      : status === 429
        ? "Gmail is temporarily limiting requests. Wait a moment and try again."
        : status >= 500
          ? "Gmail is temporarily unavailable. Please try again shortly."
          : "Unable to load dashboard data. Check that the backend and Gmail connection are available, then try again.";

    res.status(quotaExceeded ? 429 : status === 401 || status === 403 ? status : 500).json({
      message,
    });
  }
};

// ========================================
// EXPORT
// ========================================

module.exports = {
  getDashboard,
};
