import pandas as pd

print("================================")
print("SMARTMAIL-AI MASTER DATASET")
print("================================")

# Dataset files
files = [
    "dataset/clean_training_emails.csv",
    "dataset/additional_converted.csv",
    "dataset/clean_email_dataset.csv"
]

datasets = []

for file in files:

    print("\nLoading:", file)

    df = pd.read_csv(file)

    # Standardize columns
    if "labels" in df.columns:
        df = df.rename(columns={"labels": "category"})

    # Keep required columns
    df = df[["text", "category"]]

    # Remove missing values
    df = df.dropna(
        subset=["text", "category"]
    )

    # Clean text
    df["text"] = (
        df["text"]
        .astype(str)
        .str.strip()
    )

    # Clean category
    df["category"] = (
        df["category"]
        .astype(str)
        .str.strip()
    )

    # Remove empty text
    df = df[df["text"] != ""]

    datasets.append(df)

    print("Rows:", len(df))


# Combine datasets
combined = pd.concat(
    datasets,
    ignore_index=True
)

print("\n================================")
print("BEFORE DUPLICATE REMOVAL")
print("================================")

print("Total rows:", len(combined))

print("\nCategory distribution:")

print(
    combined["category"]
    .value_counts()
)


# Remove exact duplicate emails
before = len(combined)

combined = combined.drop_duplicates(
    subset=["text"]
)

duplicates_removed = (
    before - len(combined)
)

print("\n================================")
print("DUPLICATE REMOVAL")
print("================================")

print(
    "Duplicates removed:",
    duplicates_removed
)

print(
    "Rows remaining:",
    len(combined)
)


# Shuffle dataset
combined = combined.sample(
    frac=1,
    random_state=42
).reset_index(drop=True)


# Save
OUTPUT_FILE = (
    "dataset/final_training_emails.csv"
)

combined.to_csv(
    OUTPUT_FILE,
    index=False
)


print("\n================================")
print("FINAL DATASET CREATED")
print("================================")

print("File:", OUTPUT_FILE)
print("Total emails:", len(combined))

print("\nFinal category distribution:")

print(
    combined["category"]
    .value_counts()
)

print("\nSaved successfully!")