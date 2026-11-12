import pandas as pd
import joblib

from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.svm import LinearSVC

from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix
)

print("================================")
print("SmartMail-AI V3 MODEL TRAINING")
print("================================")


# ==========================================
# 1. LOAD DATASET
# ==========================================

DATASET = "dataset/final_training_emails.csv"

print("\nLoading dataset...")

df = pd.read_csv(DATASET)

print("Total emails:", len(df))


# ==========================================
# 2. CHECK DATA
# ==========================================

print("\nCategory distribution:")

print(
    df["category"].value_counts()
)


# ==========================================
# 3. INPUT AND TARGET
# ==========================================

X = df["text"].fillna("")
y = df["category"]


# ==========================================
# 4. TRAIN / TEST SPLIT
# ==========================================

print("\nSplitting dataset...")

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42,
    stratify=y
)

print("Training emails:", len(X_train))
print("Testing emails:", len(X_test))


# ==========================================
# 5. TF-IDF
# ==========================================

print("\nCreating TF-IDF features...")

vectorizer = TfidfVectorizer(
    max_features=15000,
    stop_words="english",
    ngram_range=(1, 2),
    sublinear_tf=True,
    min_df=2
)

X_train_tfidf = vectorizer.fit_transform(X_train)

X_test_tfidf = vectorizer.transform(X_test)

print(
    "TF-IDF vocabulary size:",
    len(vectorizer.vocabulary_)
)


# ==========================================
# 6. TRAIN LOGISTIC REGRESSION
# ==========================================

print("\nTraining Linear SVM...")

model = LinearSVC(
        C=1.0,
        random_state=42
    )

model.fit(
    X_train_tfidf,
    y_train
)

print("Training completed.")


# ==========================================
# 7. PREDICTION
# ==========================================

print("\nGenerating predictions...")

y_pred = model.predict(
    X_test_tfidf
)


# ==========================================
# 8. ACCURACY
# ==========================================

accuracy = accuracy_score(
    y_test,
    y_pred
)


# ==========================================
# 9. PERFORMANCE
# ==========================================

print("\n================================")
print("V3 MODEL PERFORMANCE")
print("================================")

print(
    "Accuracy:",
    round(accuracy * 100, 2),
    "%"
)


# ==========================================
# 10. CLASSIFICATION REPORT
# ==========================================

print("\nClassification Report:")

print(
    classification_report(
        y_test,
        y_pred
    )
)


# ==========================================
# 11. CONFUSION MATRIX
# ==========================================

print("\nConfusion Matrix:")

print(
    confusion_matrix(
        y_test,
        y_pred
    )
)


# ==========================================
# 12. SAVE MODEL
# ==========================================

model_data = {
    "model": model,
    "vectorizer": vectorizer
}

MODEL_FILE = "models/email_classifier_v3.pkl"

joblib.dump(
    model_data,
    MODEL_FILE
)


print("\n================================")
print("V3 MODEL SAVED")
print("================================")

print(
    "File:",
    MODEL_FILE
)