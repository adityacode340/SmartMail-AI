import joblib

# Load trained model
model_data = joblib.load("models/email_classifier.pkl")

model = model_data["model"]
vectorizer = model_data["vectorizer"]

print("================================")
print("SmartMail-AI Email Classifier")
print("================================")

while True:

    email_text = input("\nEnter email text (or type 'exit'): ")

    if email_text.lower() == "exit":
        print("Exiting...")
        break

    # Convert text into TF-IDF
    email_tfidf = vectorizer.transform([email_text])

    # Predict category
    prediction = model.predict(email_tfidf)[0]

    # Get probabilities
    probabilities = model.predict_proba(email_tfidf)[0]

    # Highest confidence
    confidence = max(probabilities) * 100

    print("\n--------------------------------")
    print("Predicted Category:", prediction)
    print("Confidence:", round(confidence, 2), "%")
    print("--------------------------------")