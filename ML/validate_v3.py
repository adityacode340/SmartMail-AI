import pandas as pd
import joblib

from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix
)

print("================================")
print("SmartMail-AI V3 VALIDATION")
print("================================")

DATASET = "dataset/validation_emails.csv"
MODEL_FILE = "models/email_classifier_v3.pkl"

print("\nLoading validation dataset...")

df = pd.read_csv(DATASET)

print("Validation emails:", len(df))

print("\nCategory distribution:")
print(df["category"].value_counts())

print("\nLoading V3 model...")

model_data = joblib.load(MODEL_FILE)

model = model_data["model"]
vectorizer = model_data["vectorizer"]

print("V3 model loaded successfully!")
print("Model type:", type(model).__name__)

# --------------------------------
# Prepare data
# --------------------------------

X = df["text"].fillna("")
y = df["category"]

print("\nGenerating predictions...")

# Convert email text into TF-IDF features
X_tfidf = vectorizer.transform(X)

# Generate predictions
predictions = model.predict(X_tfidf)

# Save predictions
df["predicted_category"] = predictions

# --------------------------------
# Calculate accuracy
# --------------------------------

accuracy = accuracy_score(y, predictions)

print("\n================================")
print("V3 VALIDATION RESULT")
print("================================")

print("Accuracy:", round(accuracy * 100, 2), "%")

# --------------------------------
# Classification Report
# --------------------------------

print("\nClassification Report:")

print(
    classification_report(
        y,
        predictions
    )
)

# --------------------------------
# Confusion Matrix
# --------------------------------

print("\nConfusion Matrix:")

print(
    confusion_matrix(
        y,
        predictions
    )
)

# --------------------------------
# Individual Predictions
# --------------------------------

print("\n================================")
print("INDIVIDUAL PREDICTIONS")
print("================================")

for index, row in df.iterrows():

    status = "CORRECT"

    if row["category"] != row["predicted_category"]:
        status = "WRONG"

    print(
        f"\n{status}"
        f"\nActual: {row['category']}"
        f"\nPredicted: {row['predicted_category']}"
        f"\nEmail: {row['text']}"
    )

# --------------------------------
# Save validation results
# --------------------------------

OUTPUT_FILE = "dataset/v3_validation_results.csv"

df.to_csv(
    OUTPUT_FILE,
    index=False
)

print("\n================================")
print("VALIDATION COMPLETED")
print("================================")

print("Results saved to:")
print(OUTPUT_FILE)