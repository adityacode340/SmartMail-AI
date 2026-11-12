const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

const FEEDBACK_FILE = path.join(__dirname, "..", "data", "category-feedback.json");
const CATEGORIES = new Set([
  "Education",
  "Finance",
  "Personal",
  "Promotions",
  "Shopping",
  "Work",
  "Spam",
]);

const readStore = () => {
  try {
    return JSON.parse(fs.readFileSync(FEEDBACK_FILE, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return {};
    console.error("Unable to read saved category feedback:", error.message);
    return {};
  }
};

const writeStore = (store) => {
  fs.mkdirSync(path.dirname(FEEDBACK_FILE), { recursive: true });
  const temporaryFile = `${FEEDBACK_FILE}.tmp`;
  fs.writeFileSync(temporaryFile, JSON.stringify(store, null, 2));
  fs.renameSync(temporaryFile, FEEDBACK_FILE);
};

const getAccountKey = (tokens) => {
  const idToken = tokens?.id_token;
  if (!idToken) return null;

  try {
    const claims = JSON.parse(Buffer.from(idToken.split(".")[1], "base64url").toString());
    return claims.sub ? crypto.createHash("sha256").update(claims.sub).digest("hex") : null;
  } catch {
    return null;
  }
};

const getSenderKey = (sender) => {
  const address = String(sender || "").match(/<([^>]+)>/)?.[1] || sender;
  const normalizedAddress = String(address || "").trim().toLowerCase();
  return normalizedAddress
    ? crypto.createHash("sha256").update(normalizedAddress).digest("hex")
    : null;
};

const getAccountFeedback = (accountKey) => {
  if (!accountKey) return () => null;
  const account = readStore()[accountKey];
  if (!account) return () => null;

  return (messageId, sender) => {
    const savedFeedback = account.messages?.[messageId];
    if (savedFeedback) return savedFeedback;

    const senderKey = getSenderKey(sender);
    const senderCategory = senderKey && account.senderPreferences?.[senderKey];
    if (!senderCategory) return null;

    return {
      category: senderCategory,
      source: "sender_preference",
      confirmed: true,
    };
  };
};

const getFeedback = (accountKey, messageId, sender) =>
  getAccountFeedback(accountKey)(messageId, sender);

const saveFeedback = ({ accountKey, messageId, sender, category, applyToSender, originalCategory }) => {
  if (!accountKey) throw new Error("The Google account could not be identified.");
  if (!CATEGORIES.has(category)) throw new Error("Choose a valid email category.");

  const store = readStore();
  const account = store[accountKey] || { messages: {}, senderPreferences: {} };
  const senderKey = getSenderKey(sender);
  const record = {
    category,
    source: "user_feedback",
    confirmed: true,
    originalCategory: originalCategory || null,
    updatedAt: new Date().toISOString(),
  };

  account.messages[messageId] = record;
  if (applyToSender && senderKey) {
    account.senderPreferences[senderKey] = category;
  } else if (senderKey) {
    delete account.senderPreferences[senderKey];
  }

  store[accountKey] = account;
  writeStore(store);
  return record;
};

const applyFeedback = (prediction, feedback) => {
  if (!feedback) return { ...prediction, feedback: null };

  return {
    ...prediction,
    category: feedback.category,
    feedback: {
      ...feedback,
      originalCategory: feedback.originalCategory || prediction.category,
    },
  };
};

module.exports = {
  CATEGORIES,
  getAccountKey,
  getAccountFeedback,
  getFeedback,
  saveFeedback,
  applyFeedback,
};
