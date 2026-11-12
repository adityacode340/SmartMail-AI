from datasets import load_dataset

print("Downloading Enron email dataset...")
print("This may take some time because the dataset is large.")

dataset = load_dataset(
    "corbt/enron-emails",
    split="train"
)

print("\nDownload completed!")
print("Total emails:", len(dataset))

# Convert to pandas
df = dataset.to_pandas()

# Save a local copy
df.to_csv(
    "dataset/enron_raw.csv",
    index=False
)

print("\nSaved to:")
print("dataset/enron_raw.csv")