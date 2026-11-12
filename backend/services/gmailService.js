const { google } = require("googleapis");
const crypto = require("node:crypto");

const INBOX_PAGE_CACHE_TTL_MS = 5 * 60 * 1000;
const inboxPageCache = new Map();
const inboxPageRequests = new Map();
const inboxQuotaCooldown = new Map();

const isGmailQuotaError = (error) => {
  const apiError = error?.response?.data?.error;
  const message = [error?.message, apiError?.message, apiError?.details]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  const reasons = (apiError?.errors || []).map((item) => item.reason).join(" ").toLowerCase();
  return message.includes("quota exceeded")
    || message.includes("rate limit")
    || reasons.includes("ratelimit")
    || reasons.includes("userratelimit");
};

const getGmailClient = (oauth2Client) => {
  return google.gmail({
    version: "v1",
    auth: oauth2Client,
  });
};

const createAuthenticatedClient = (tokens) => {
  const client = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI,
  );

  client.setCredentials(tokens);

  return client;
};

const mapWithConcurrency = async (items, limit, mapper) => {
  const results = new Array(items.length);
  let nextIndex = 0;

  const workers = Array.from(
    { length: Math.min(limit, items.length) },
    async () => {
      while (nextIndex < items.length) {
        const index = nextIndex++;
        results[index] = await mapper(items[index]);
      }
    },
  );

  await Promise.all(workers);
  return results;
};

const getMessageWithRetry = async (gmail, messageId) => {
  const maxAttempts = 3;

  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      return await gmail.users.messages.get({
        userId: "me",
        id: messageId,
        format: "full",
      });
    } catch (error) {
      const status = Number(error.code || error.response?.status);
      const retryable = status === 429 || status >= 500;
      if (!retryable || attempt === maxAttempts) throw error;
      await new Promise((resolve) => setTimeout(resolve, 300 * (2 ** (attempt - 1))));
    }
  }
};

const fetchInboxMessages = async (oauth2Client, { pageToken, maxResults = 100 } = {}) => {
  const gmail = getGmailClient(oauth2Client);

  const response = await gmail.users.messages.list({
    userId: "me",
    includeSpamTrash: true,
    maxResults: Math.min(Math.max(Number(maxResults) || 10, 1), 10),
    ...(pageToken ? { pageToken } : {}),
  });

  const messages = response.data.messages || [];

  const detailedMessages = await mapWithConcurrency(messages, 4, async (message) => {
      const result = await getMessageWithRetry(gmail, message.id);

      const headers = result.data.payload?.headers || [];

      const getHeader = (name) => {
        const header = headers.find(
          (item) => item.name.toLowerCase() === name.toLowerCase(),
        );

        return header ? header.value : "";
      };

      const bodies = extractEmailBodies(result.data.payload);
      const plainBody = bodies.plainText;
      const htmlBody = bodies.htmlText;
      const classificationBody = (plainBody || cleanHtmlToText(htmlBody) || result.data.snippet || "").slice(0, 10000);

      return {
        id: result.data.id,
        threadId: result.data.threadId,
        sender: getHeader("From"),
        recipient: getHeader("To"),
        subject: getHeader("Subject"),
        date: getHeader("Date"),
        snippet: result.data.snippet || "",
        _classificationText: `Subject: ${getHeader("Subject")}\nFrom: ${getHeader("From")}\n${classificationBody}`,
      };
    });

  return {
    emails: detailedMessages,
    nextPageToken: response.data.nextPageToken || null,
    resultSizeEstimate: response.data.resultSizeEstimate || detailedMessages.length,
  };
};

const getInboxMessages = async (oauth2Client, { pageToken, maxResults = 10, accountKey } = {}) => {
  const pageSize = Math.min(Math.max(Number(maxResults) || 10, 1), 10);
  const userKey = accountKey || oauth2Client.credentials?.id_token || oauth2Client.credentials?.refresh_token;
  const cacheKey = !pageToken && userKey
    ? `${crypto.createHash("sha256").update(userKey).digest("hex")}:${pageSize}`
    : null;

  if (!cacheKey) return fetchInboxMessages(oauth2Client, { pageToken, maxResults: pageSize });

  const cached = inboxPageCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) return cached.page;
  if (cached) inboxPageCache.delete(cacheKey);

  const cooldown = inboxQuotaCooldown.get(cacheKey);
  if (cooldown && cooldown.expiresAt > Date.now()) throw cooldown.error;
  if (cooldown) inboxQuotaCooldown.delete(cacheKey);

  if (inboxPageRequests.has(cacheKey)) return inboxPageRequests.get(cacheKey);

  const request = fetchInboxMessages(oauth2Client, { maxResults: pageSize })
    .then((page) => {
      inboxPageCache.set(cacheKey, { page, expiresAt: Date.now() + INBOX_PAGE_CACHE_TTL_MS });
      if (inboxPageCache.size > 100) inboxPageCache.delete(inboxPageCache.keys().next().value);
      return page;
    })
    .catch((error) => {
      if (isGmailQuotaError(error)) {
        inboxQuotaCooldown.set(cacheKey, {
          error,
          expiresAt: Date.now() + 60 * 1000,
        });
      }
      throw error;
    })
    .finally(() => inboxPageRequests.delete(cacheKey));

  inboxPageRequests.set(cacheKey, request);
  return request;
};

const getAllMailboxMessages = async (oauth2Client) => {
  const emails = [];
  let pageToken;

  do {
    const page = await getInboxMessages(oauth2Client, { pageToken, maxResults: 500 });
    emails.push(...page.emails);
    pageToken = page.nextPageToken;
  } while (pageToken);

  return emails;
};

// Decode Gmail body
const decodeBody = (data) => {
  if (!data) return "";

  return Buffer.from(data, "base64url").toString("utf-8");
};

// Remove HTML tags and clean HTML entities
const cleanHtmlToText = (html) => {
  if (!html) return "";

  return (
    html
      // Remove script and style sections
      .replace(/<script[\s\S]*?<\/script>/gi, "")
      .replace(/<style[\s\S]*?<\/style>/gi, "")

      // Convert common block tags to new lines
      .replace(/<\/(p|div|br|li|tr|h1|h2|h3|h4|h5|h6)>/gi, "\n")

      // Remove remaining HTML tags
      .replace(/<[^>]+>/g, "")

      // Decode common HTML entities
      .replace(/&nbsp;/gi, " ")
      .replace(/&amp;/gi, "&")
      .replace(/&lt;/gi, "<")
      .replace(/&gt;/gi, ">")
      .replace(/&quot;/gi, '"')
      .replace(/&#39;/gi, "'")

      // Clean excessive whitespace
      .replace(/[ \t]+/g, " ")
      .replace(/\n\s*\n\s*\n/g, "\n\n")
      .trim()
  );
};

// Extract both plain text and HTML from Gmail payload
const extractEmailBodies = (payload) => {
  let plainText = "";
  let htmlText = "";

  if (!payload) {
    return {
      plainText,
      htmlText,
    };
  }

  // Direct body
  if (payload.body?.data) {
    const decoded = decodeBody(payload.body.data);

    if (payload.mimeType === "text/plain") {
      plainText += decoded;
    }

    if (payload.mimeType === "text/html") {
      htmlText += decoded;
    }
  }

  // Multipart email
  if (payload.parts) {
    for (const part of payload.parts) {
      const result = extractEmailBodies(part);

      if (result.plainText) {
        plainText += "\n" + result.plainText;
      }

      if (result.htmlText) {
        htmlText += "\n" + result.htmlText;
      }
    }
  }

  return {
    plainText: plainText.trim(),
    htmlText: htmlText.trim(),
  };
};

const getEmailById = async (oauth2Client, emailId) => {
  const gmail = getGmailClient(oauth2Client);

  const result = await gmail.users.messages.get({
    userId: "me",
    id: emailId,
    format: "full",
  });

  const message = result.data;
  const headers = message.payload?.headers || [];

  const getHeader = (name) => {
    const header = headers.find(
      (item) => item.name.toLowerCase() === name.toLowerCase()
    );

    return header ? header.value : "";
  };

  // Decode Gmail Base64URL data
  const decodeBody = (data) => {
    if (!data) return "";

    return Buffer.from(data, "base64url").toString("utf-8");
  };

  // Recursively find HTML and plain-text parts
  const extractBodies = (payload) => {
    let html = "";
    let text = "";

    if (!payload) {
      return { html, text };
    }

    // Direct HTML body
    if (payload.mimeType === "text/html" && payload.body?.data) {
      html = decodeBody(payload.body.data);
    }

    // Direct plain text body
    if (payload.mimeType === "text/plain" && payload.body?.data) {
      text = decodeBody(payload.body.data);
    }

    // Check multipart sections
    if (payload.parts) {
      for (const part of payload.parts) {
        const result = extractBodies(part);

        if (!html && result.html) {
          html = result.html;
        }

        if (!text && result.text) {
          text = result.text;
        }
      }
    }

    return { html, text };
  };

  const { html, text } = extractBodies(message.payload);

  // Create a plain-text version from HTML as fallback
  const cleanHtml = html
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n\n")
    .replace(/<\/div>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&#39;/gi, "'")
    .replace(/&quot;/gi, '"')
    .trim();

  const bodyText =
    text ||
    cleanHtml ||
    message.snippet ||
    "No email content available.";

  return {
    id: message.id,
    threadId: message.threadId,

    sender: getHeader("From"),
    recipient: getHeader("To"),
    subject: getHeader("Subject"),
    date: getHeader("Date"),

    snippet: message.snippet || "",

    // Plain text for AI processing
    body: bodyText,

    // Original HTML for displaying the email
    bodyHtml: html || "",

    // Indicates which version was found
    bodyType: html ? "html" : "text",
  };
};

// ========================================
// GET DASHBOARD GMAIL STATS
// ========================================

const getDashboardGmailStats = async (oauth2Client) => {
  const gmail = getGmailClient(oauth2Client);

  // Get unread count
  const unreadResponse = await gmail.users.labels.get({
    userId: "me",
    id: "UNREAD",
  });

  // Get spam count
  const spamResponse = await gmail.users.labels.get({
    userId: "me",
    id: "SPAM",
  });

  // Get important count
  const importantResponse = await gmail.users.labels.get({
    userId: "me",
    id: "IMPORTANT",
  });

  return {
    unreadEmails: unreadResponse.data.messagesTotal || 0,
    spamEmails: spamResponse.data.messagesTotal || 0,
    importantEmails: importantResponse.data.messagesTotal || 0,
  };
};

module.exports = {
  getGmailClient,
  getInboxMessages,
  getAllMailboxMessages,
  getEmailById,
  createAuthenticatedClient,
  getDashboardGmailStats,
  isGmailQuotaError,
};
