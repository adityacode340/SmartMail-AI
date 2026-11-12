import pandas as pd

INPUT_FILE = "dataset/email_dataset.csv"
OUTPUT_FILE = "dataset/clean_email_dataset.csv"

print("================================")
print("CLEANING NEW EMAIL DATASET")
print("================================")

# Load dataset
df = pd.read_csv(INPUT_FILE)

print("\nOriginal rows:", len(df))

# Keep only required columns
df = df[["text", "labels"]]

# Remove missing values
df = df.dropna(subset=["text", "labels"])

# Convert to string
df["text"] = df["text"].astype(str).str.strip()
df["labels"] = df["labels"].astype(str).str.strip()

# Remove empty emails
df = df[df["text"] != ""]

# Standardize category names
df["labels"] = df["labels"].str.lower().str.strip()

# Convert category names to our standard names
category_mapping = {
    "work": "Work",
    "personal": "Personal",
    "finance": "Finance",
    "promotions": "Promotions",
    "shopping": "Shopping",
    "education": "Education"
}

df["category"] = df["labels"].map(category_mapping)

# Remove anything that doesn't belong to our six categories
df = df.dropna(subset=["category"])

# Remove duplicate email text
before_duplicates = len(df)

df = df.drop_duplicates(
    subset=["text"]
)

duplicates_removed = (
    before_duplicates - len(df)
)

# Keep only text + category
df = df[["text", "category"]]

# Save
df.to_csv(
    OUTPUT_FILE,
    index=False
)

print("\nDuplicates removed:", duplicates_removed)
print("Final rows:", len(df))

print("\nCategory distribution:")
print(df["category"].value_counts())

print("\n================================")
print("CLEAN DATASET SAVED")
print("================================")

print("File:", OUTPUT_FILE)