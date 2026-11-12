const { classifyEmail } = require("./mlService");
const { getAccountFeedback, applyFeedback } = require("./feedbackService");

const predictionCache = new Map();
const CACHE_TTL_MS = 5 * 60 * 1000;
const MAX_CACHE_ENTRIES = 20000;

const mapWithConcurrency = async (items, limit, mapper) => {
  const results = new Array(items.length);
  let nextIndex = 0;

  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (nextIndex < items.length) {
      const index = nextIndex++;
      results[index] = await mapper(items[index]);
    }
  });

  await Promise.all(workers);
  return results;
};

const analyzeInboxPage = (emails, accountKey) => {
  const feedbackForAccount = getAccountFeedback(accountKey);
  return mapWithConcurrency(emails, 5, async (email) => {
    const emailText = email._classificationText || `Subject: ${email.subject || ""}\nFrom: ${email.sender || ""}\n${email.snippet || ""}`;
    const cacheKey = accountKey ? `${accountKey}:${email.id}` : null;
    const cached = cacheKey && predictionCache.get(cacheKey);
    let prediction = cached && cached.expiresAt > Date.now() ? cached.value : null;

    if (!prediction) {
      if (cached) predictionCache.delete(cacheKey);
      prediction = await classifyEmail(emailText);
      if (cacheKey && prediction.category !== "Unclassified") {
        if (predictionCache.size >= MAX_CACHE_ENTRIES) {
          predictionCache.delete(predictionCache.keys().next().value);
        }
        predictionCache.set(cacheKey, { value: prediction, expiresAt: Date.now() + CACHE_TTL_MS });
      }
    }

    const { _classificationText, ...emailResponse } = email;
    return {
      ...emailResponse,
      ...applyFeedback(prediction, feedbackForAccount(email.id, email.sender)),
    };
  });
};

module.exports = { analyzeInboxPage };
