import pandas as pd
import time

from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer

from sklearn.linear_model import LogisticRegression
from sklearn.svm import LinearSVC
from sklearn.naive_bayes import MultinomialNB

from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    classification_report
)


print("================================")
print("SmartMail-AI MODEL COMPARISON")
print("================================")


# --------------------------------
# 1. Load dataset
# --------------------------------

print("\nLoading dataset...")

df = pd.read_csv(
    "dataset/final_training_emails.csv"
)

print("Total emails:", len(df))

print("\nCategory distribution:")
print(df["category"].value_counts())


# --------------------------------
# 2. Prepare data
# --------------------------------

X = df["text"].fillna("")
y = df["category"]


# --------------------------------
# 3. Same train/test split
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
# 4. TF-IDF
# --------------------------------

print("\nCreating TF-IDF features...")

vectorizer = TfidfVectorizer(
    max_features=10000,
    stop_words="english",
    ngram_range=(1, 2),
    sublinear_tf=True
)

X_train_tfidf = vectorizer.fit_transform(X_train)
X_test_tfidf = vectorizer.transform(X_test)

print("TF-IDF completed.")


# --------------------------------
# 5. Define models
# --------------------------------

models = {

    "Logistic Regression": LogisticRegression(
        max_iter=2000,
        C=1.5,
        random_state=42
    ),

    "Linear SVM": LinearSVC(
        C=1.0,
        random_state=42
    ),

    "Naive Bayes": MultinomialNB(
        alpha=0.1
    )
}


# --------------------------------
# 6. Train and evaluate
# --------------------------------

results = []


for name, model in models.items():

    print("\n================================")
    print(name)
    print("================================")

    start_time = time.time()

    model.fit(
        X_train_tfidf,
        y_train
    )

    training_time = time.time() - start_time

    y_pred = model.predict(
        X_test_tfidf
    )

    accuracy = accuracy_score(
        y_test,
        y_pred
    )

    precision = precision_score(
        y_test,
        y_pred,
        average="macro",
        zero_division=0
    )

    recall = recall_score(
        y_test,
        y_pred,
        average="macro",
        zero_division=0
    )

    f1 = f1_score(
        y_test,
        y_pred,
        average="macro",
        zero_division=0
    )

    print("\nAccuracy:",
          round(accuracy * 100, 2), "%")

    print(
        "Macro Precision:",
        round(precision * 100, 2), "%"
    )

    print(
        "Macro Recall:",
        round(recall * 100, 2), "%"
    )

    print(
        "Macro F1:",
        round(f1 * 100, 2), "%"
    )

    print(
        "Training time:",
        round(training_time, 2),
        "seconds"
    )

    print("\nClassification Report:")

    print(
        classification_report(
            y_test,
            y_pred,
            zero_division=0
        )
    )

    results.append({
        "Model": name,
        "Accuracy": round(accuracy * 100, 2),
        "Precision": round(precision * 100, 2),
        "Recall": round(recall * 100, 2),
        "F1 Score": round(f1 * 100, 2),
        "Training Time": round(training_time, 2)
    })


# --------------------------------
# 7. Comparison table
# --------------------------------

results_df = pd.DataFrame(results)

print("\n================================")
print("FINAL MODEL COMPARISON")
print("================================")

print(
    results_df.to_string(index=False)
)

# Save comparison
results_df.to_csv(
    "model_comparison.csv",
    index=False
)

print("\nComparison saved to:")
print("model_comparison.csv")