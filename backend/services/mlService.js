const classifyEmail = async (emailText) => {
  try {
    const response = await fetch("http://127.0.0.1:8000/predict", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text: emailText,
      }),
    });

    if (!response.ok) {
      throw new Error("ML API request failed");
    }

    const result = await response.json();

    return {
      category: result.category || "Unclassified",
      confidence: Number(result.confidence) || 0,
      probabilities: result.probabilities || {},
      modelVersion: result.modelVersion || "N/A",
    };
  } catch (error) {
    console.error("ML Service Error:", error);

    return {
      category: "Unclassified",
      confidence: 0,
      probabilities: {},
      modelVersion: "N/A"

    };
  }
};

module.exports = {
  classifyEmail,
};
