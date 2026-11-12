import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix


# ---------------------------------------
# 1. Load balanced dataset
# ---------------------------------------

print("Loading dataset...")

df = pd.read_csv("dataset/balanced_training_emails.csv")

print("Total emails:", len(df))


# ---------------------------------------
# 2. Prepare input and output
# ---------------------------------------

X = df["text"].fillna("")
y = df["category"]


# ---------------------------------------
# 3. Split dataset
# ---------------------------------------

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42,
    stratify=y
)

print("\nTraining emails:", len(X_train))
print("Testing emails:", len(X_test))


# ---------------------------------------
# 4. Convert email text into numbers
# ---------------------------------------

print("\nCreating TF-IDF features...")

vectorizer = TfidfVectorizer(
    max_features=5000,
    stop_words="english",
    ngram_range=(1, 2)
)

X_train_tfidf = vectorizer.fit_transform(X_train)
X_test_tfidf = vectorizer.transform(X_test)

print("TF-IDF conversion completed.")


# ---------------------------------------
# 5. Train Logistic Regression
# ---------------------------------------

print("\nTraining model...")

model = LogisticRegression(
    max_iter=1000,
    random_state=42
)

model.fit(X_train_tfidf, y_train)

print("Model training completed.")


# ---------------------------------------
# 6. Test model
# ---------------------------------------

y_pred = model.predict(X_test_tfidf)

accuracy = accuracy_score(y_test, y_pred)

print("\n================================")
print("MODEL PERFORMANCE")
print("================================")

print("Accuracy:", round(accuracy * 100, 2), "%")

print("\nClassification Report:")
print(classification_report(y_test, y_pred))

print("\nConfusion Matrix:")
print(confusion_matrix(y_test, y_pred))


# ---------------------------------------
# 7. Save model + vectorizer
# ---------------------------------------

model_data = {
    "model": model,
    "vectorizer": vectorizer
}

joblib.dump(
    model_data,
    "models/email_classifier.pkl"
)

print("\n================================")
print("MODEL SAVED SUCCESSFULLY")
print("================================")

print("File: models/email_classifier.pkl")