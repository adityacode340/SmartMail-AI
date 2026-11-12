import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression

from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix
)


print("================================")
print("SmartMail-AI ML MODEL V2")
print("================================")

# --------------------------------
# 1. Load dataset
# --------------------------------

print("\nLoading dataset...")

df = pd.read_csv(
    "dataset/combined_training_emails.csv"
)

print("Total emails:", len(df))


# --------------------------------
# 2. Dataset information
# --------------------------------

print("\nCategory distribution:")

print(
    df["category"].value_counts()
)


# --------------------------------
# 3. Prepare data
# --------------------------------

X = df["text"].fillna("")
y = df["category"]


# --------------------------------
# 4. Train/test split
# --------------------------------

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42,
    stratify=y
)

print("\nTraining emails:", len(X_train))
print("Testing emails:", len(X_test))


# --------------------------------
# 5. TF-IDF
# --------------------------------

print("\nCreating TF-IDF features...")

vectorizer = TfidfVectorizer(
    max_features=10000,
    stop_words="english",
    ngram_range=(1, 2),
    sublinear_tf=True
)

X_train_tfidf = vectorizer.fit_transform(
    X_train
)

X_test_tfidf = vectorizer.transform(
    X_test
)

print(
    "TF-IDF conversion completed."
)


# --------------------------------
# 6. Train Logistic Regression
# --------------------------------

print("\nTraining Logistic Regression...")

model = LogisticRegression(
    max_iter=2000,
    C=1.5,
    random_state=42
)

model.fit(
    X_train_tfidf,
    y_train
)

print("Model training completed.")


# --------------------------------
# 7. Predictions
# --------------------------------

y_pred = model.predict(
    X_test_tfidf
)


# --------------------------------
# 8. Evaluation
# --------------------------------

accuracy = accuracy_score(
    y_test,
    y_pred
)

print("\n================================")
print("MODEL PERFORMANCE")
print("================================")

print(
    "Accuracy:",
    round(accuracy * 100, 2),
    "%"
)

print("\nClassification Report:")

print(
    classification_report(
        y_test,
        y_pred
    )
)

print("\nConfusion Matrix:")

print(
    confusion_matrix(
        y_test,
        y_pred
    )
)


# --------------------------------
# 9. Save model
# --------------------------------

model_data = {
    "model": model,
    "vectorizer": vectorizer
}

joblib.dump(
    model_data,
    "models/email_classifier_v2.pkl"
)

print("\n================================")
print("MODEL SAVED SUCCESSFULLY")
print("================================")

print(
    "File: models/email_classifier_v2.pkl"
)