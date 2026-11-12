import pandas as pd
import re

print("Loading Enron dataset...")

df = pd.read_csv("dataset/enron_raw.csv")

print("Total emails:", len(df))


# --------------------------------------------------
# 1. Combine Subject + Body
# --------------------------------------------------

df["subject"] = df["subject"].fillna("")
df["body"] = df["body"].fillna("")

df["text"] = (
    df["subject"].astype(str)
    + " "
    + df["body"].astype(str)
)


# --------------------------------------------------
# 2. Clean text
# --------------------------------------------------

def clean_text(text):
    text = str(text)

    # Remove email addresses
    text = re.sub(
        r"\S+@\S+",
        " ",
        text
    )

    # Remove URLs
    text = re.sub(
        r"http\S+|www\S+",
        " ",
        text
    )

    # Remove extra spaces
    text = re.sub(
        r"\s+",
        " ",
        text
    )

    return text.strip()


df["text"] = df["text"].apply(clean_text)


# --------------------------------------------------
# 3. Keyword-based weak labeling
# --------------------------------------------------

def classify_email(text):

    text = text.lower()

    # Shopping
    shopping_words = [
        "amazon",
        "ebay",
        "order",
        "shipment",
        "shipping",
        "delivery",
        "delivered",
        "purchase",
        "product",
        "invoice",
        "tracking number",
        "return",
        "refund",
        "shopping"
    ]

    # Finance
    finance_words = [
        "bank",
        "banking",
        "account balance",
        "transaction",
        "payment",
        "credit card",
        "debit card",
        "loan",
        "interest rate",
        "investment",
        "stock",
        "financial",
        "wire transfer"
    ]

    # Education
    education_words = [
        "university",
        "college",
        "course",
        "class",
        "student",
        "professor",
        "assignment",
        "exam",
        "examination",
        "lecture",
        "semester",
        "degree",
        "academic",
        "research paper"
    ]

    # Promotions
    promotion_words = [
        "discount",
        "offer",
        "sale",
        "coupon",
        "promotion",
        "promo",
        "free",
        "limited time",
        "special offer",
        "save",
        "deal",
        "subscribe",
        "membership"
    ]

    # Personal
    personal_words = [
        "birthday",
        "family",
        "friend",
        "dinner",
        "lunch",
        "weekend",
        "vacation",
        "holiday",
        "party",
        "how are you",
        "miss you",
        "see you"
    ]

    scores = {
        "Shopping": 0,
        "Finance": 0,
        "Education": 0,
        "Promotions": 0,
        "Personal": 0,
        "Work": 0
    }

    for word in shopping_words:
        if word in text:
            scores["Shopping"] += 1

    for word in finance_words:
        if word in text:
            scores["Finance"] += 1

    for word in education_words:
        if word in text:
            scores["Education"] += 1

    for word in promotion_words:
        if word in text:
            scores["Promotions"] += 1

    for word in personal_words:
        if word in text:
            scores["Personal"] += 1

    # Highest scoring category
    best_category = max(
        scores,
        key=scores.get
    )

    # If no meaningful keyword was found,
    # classify as Work because Enron is primarily
    # corporate email.
    if scores[best_category] == 0:
        return "Work"

    return best_category


print("\nCreating automatic labels...")

df["category"] = df["text"].apply(
    classify_email
)


# --------------------------------------------------
# 4. Remove very short emails
# --------------------------------------------------

df = df[
    df["text"].str.len() >= 30
]


# --------------------------------------------------
# 5. Keep only required columns
# --------------------------------------------------

training_df = df[
    ["text", "category"]
]


# --------------------------------------------------
# 6. Limit dataset size
# --------------------------------------------------

training_df = training_df.head(10000)


# --------------------------------------------------
# 7. Save dataset
# --------------------------------------------------

training_df.to_csv(
    "dataset/training_emails.csv",
    index=False
)


print("\nDataset created successfully!")

print(
    "Number of training emails:",
    len(training_df)
)

print("\nCategory distribution:")

print(
    training_df["category"].value_counts()
)

print(
    "\nSaved as: dataset/training_emails.csv"
)