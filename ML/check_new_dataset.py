import pandas as pd

FILE = "dataset/email_dataset.csv"

print("================================")
print("NEW DATASET INSPECTION")
print("================================")

# Load dataset
df = pd.read_csv(FILE)

print("\nColumns:")
print(df.columns.tolist())

print("\nTotal rows:")
print(len(df))

print("\nMissing values:")
print(df.isnull().sum())

print("\nCategory distribution:")
print(df["labels"].value_counts())

print("\nDuplicate rows:")
print(df.duplicated(subset=["text"]).sum())

print("\nEmpty text rows:")
print((df["text"].fillna("").str.strip() == "").sum())

print("\nCategories:")
print(df["labels"].unique())

print("\n================================")
print("FIRST 5 EMAILS")
print("================================")

print(df.head())