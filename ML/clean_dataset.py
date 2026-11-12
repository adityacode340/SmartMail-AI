import pandas as pd

INPUT_FILE = "dataset/balanced_training_emails.csv"
OUTPUT_FILE = "dataset/clean_training_emails.csv"

print("================================")
print("SmartMail-AI Dataset Cleaning")
print("================================")

print("\nLoading dataset...")

df = pd.read_csv(INPUT_FILE)

print("Original rows:", len(df))

# Remove missing values
df = df.dropna(subset=["text", "category"])

# Remove empty text
df["text"] = df["text"].astype(str).str.strip()
df = df[df["text"] != ""]

print("After removing empty rows:", len(df))

# Remove duplicate emails
before_duplicates = len(df)

df = df.drop_duplicates(
    subset=["text", "category"]
)

duplicates_removed = before_duplicates - len(df)

print("Duplicate rows removed:", duplicates_removed)
print("Rows after duplicate removal:", len(df))

# Display category distribution
print("\nCategory distribution:")

print(
    df["category"].value_counts()
)

# Save cleaned dataset
df.to_csv(
    OUTPUT_FILE,
    index=False
)

print("\n================================")
print("CLEAN DATASET CREATED")
print("================================")

print("File:", OUTPUT_FILE)
print("Total rows:", len(df))