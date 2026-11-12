import pandas as pd

ORIGINAL_FILE = "dataset/clean_training_emails.csv"
ADDITIONAL_FILE = "dataset/additional_converted.csv"

OUTPUT_FILE = "dataset/combined_training_emails.csv"

print("================================")
print("COMBINING SMARTMAIL DATASETS")
print("================================")

# Load datasets
original = pd.read_csv(ORIGINAL_FILE)
additional = pd.read_csv(ADDITIONAL_FILE)

print("\nOriginal cleaned dataset:", len(original))
print("Additional dataset:", len(additional))

# Combine
df = pd.concat(
    [original, additional],
    ignore_index=True
)

print("\nRows before duplicate removal:", len(df))

# Remove duplicate email text
df = df.drop_duplicates(
    subset=["text"]
).reset_index(drop=True)

print("Rows after duplicate removal:", len(df))

print("\nCategory distribution before balancing:")
print(df["category"].value_counts())

# Target limits
target_limits = {
    "Work": 500,
    "Personal": 500,
    "Finance": 450,
    "Promotions": 450,
    "Shopping": 247,
    "Education": 148
}

balanced_parts = []

for category, limit in target_limits.items():

    category_data = df[
        df["category"] == category
    ]

    # If category has fewer rows than target,
    # keep all available rows.
    sample_size = min(
        len(category_data),
        limit
    )

    category_data = category_data.sample(
        n=sample_size,
        random_state=42
    )

    balanced_parts.append(category_data)

# Combine selected data
final_df = pd.concat(
    balanced_parts,
    ignore_index=True
)

# Shuffle final dataset
final_df = final_df.sample(
    frac=1,
    random_state=42
).reset_index(drop=True)

print("\n================================")
print("FINAL DATASET")
print("================================")

print("Total emails:", len(final_df))

print("\nCategory distribution:")
print(final_df["category"].value_counts())

# Save
final_df.to_csv(
    OUTPUT_FILE,
    index=False
)

print("\n================================")
print("DATASET SAVED")
print("================================")

print("File:", OUTPUT_FILE)