import pandas as pd

df = pd.read_csv("dataset/balanced_training_emails.csv")

print("\n================================")
print("DATASET INFORMATION")
print("================================")

print("Total rows:", len(df))

print("\nColumns:")
print(df.columns.tolist())

print("\nCategory distribution:")
print(df["category"].value_counts())

print("\nMissing values:")
print(df.isnull().sum())

print("\nDuplicate rows:", df.duplicated().sum())

print("\nEmpty text rows:", (df["text"].fillna("").str.strip() == "").sum())

print("\nSample emails:")
print(df[["category", "text"]].head(10).to_string(index=False))