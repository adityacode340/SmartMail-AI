from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
from pathlib import Path

app = Flask(__name__)

CORS(app)

print("================================")
print("SmartMail-AI ML API")
print("================================")

MODEL_FILE = Path(__file__).resolve().parent / "models" / "email_classifier_v3.pkl"
MODEL_VERSION = "V3"

print("\nLoading model:")
print(MODEL_FILE)

model_data = joblib.load(MODEL_FILE)

model = model_data["model"]
vectorizer = model_data["vectorizer"]

print("Model loaded successfully!")
print("Model version:", MODEL_VERSION)


@app.route("/", methods=["GET"])
def home():

    return jsonify({
        "message": "SmartMail-AI ML API is running!",
        "model": MODEL_VERSION
    })


@app.route("/predict", methods=["POST"])
def predict():

    try:

        data = request.get_json()

        email_text = data.get("text", "")

        if not email_text.strip():

            return jsonify({
                "error": "Email text is required"
            }), 400

        # Convert email text into TF-IDF features
        email_tfidf = vectorizer.transform(
            [email_text]
        )

        # Predict category
        prediction = model.predict(
            email_tfidf
        )[0]

        probabilities = model.predict_proba(
            email_tfidf
        )[0]

        # Get category names
        categories = model.classes_

        # Create probability dictionary
        category_probabilities = {}

        for category, probability in zip(
            categories,
            probabilities
        ):
            category_probabilities[category] = round(
                probability * 100,
                2
            )

        # Highest probability
        confidence = max(probabilities) * 100

        return jsonify({

            "category": prediction,

            "confidence": round(
            confidence,
            2
        ),

            "probabilities": category_probabilities,

            "modelVersion": MODEL_VERSION

        })

    except Exception as error:

        print(
            "Prediction error:",
            error
        )

        return jsonify({
            "error": "Unable to classify email"
        }), 500


if __name__ == "__main__":

    app.run(
        host="127.0.0.1",
        port=8000,
        debug=True
    )
