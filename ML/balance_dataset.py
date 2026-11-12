import pandas as pd

# Load dataset
input_file = "dataset/training_emails.csv"

print("Loading training dataset...")

df = pd.read_csv(input_file)

print("Total emails:", len(df))

# Find the smallest category
min_count = df["category"].value_counts().min()

print("\nSmallest category size:", min_count)

# Store balanced parts
balanced_parts = []

for category in df["category"].unique():
    category_data = df[df["category"] == category]

    sampled_data = category_data.sample(
        n=min_count,
        random_state=42
    )

    balanced_parts.append(sampled_data)

# Combine all categories
balanced_df = pd.concat(
    balanced_parts,
    ignore_index=True
)

# Shuffle dataset
balanced_df = balanced_df.sample(
    frac=1,
    random_state=42
).reset_index(drop=True)

# Save balanced dataset
output_file = "dataset/balanced_training_emails.csv"

balanced_df.to_csv(
    output_file,
    index=False
)

print("\nBalanced dataset created successfully!")

print("Number of emails:", len(balanced_df))

print("\nCategory distribution:")
print(balanced_df["category"].value_counts())

print("\nSaved as:", output_file)