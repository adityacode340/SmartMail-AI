import json
import pandas as pd

INPUT_FILE = "dataset/additional_emails.json"
OUTPUT_FILE = "dataset/additional_converted.csv"

print("================================")
print("CONVERTING ADDITIONAL DATASET")
print("================================")

# Load JSON
with open(INPUT_FILE, "r", encoding="utf-8") as f:
    data = json.load(f)

print("\nOriginal emails:", len(data))

# Label mapping
label_mapping = {
    "Business": "Work",
    "Job Application": "Work",
    "Customer Support": "Work",

    "Finance & Bills": "Finance",

    "Promotions": "Promotions",
    "Newsletters": "Promotions",

    "Personal": "Personal",
    "Events & Invitations": "Personal",
    "Travel & Bookings": "Personal",
    "Reminders": "Personal"
}

records = []

for email in data:

    subject = str(email.get("subject", "")).strip()
    body = str(email.get("body", "")).strip()

    labels = email.get("labels", [])

    # Find the first matching category
    category = None

    for label in labels:
        if label in label_mapping:
            category = label_mapping[label]
            break

    # Skip emails that cannot be mapped
    if category is None:
        continue

    # Combine subject and body
    text = f"Subject: {subject}\n{body}"

    # Skip empty emails
    if not text.strip():
        continue

    records.append({
        "text": text,
        "category": category
    })

# Create dataframe
df = pd.DataFrame(records)

print("\nConverted emails:", len(df))

print("\nCategory distribution:")
print(df["category"].value_counts())

# Remove exact duplicates
before = len(df)

df = df.drop_duplicates(
    subset=["text", "category"]
)

removed = before - len(df)

print("\nDuplicate emails removed:", removed)
print("Final converted emails:", len(df))

# Save
df.to_csv(
    OUTPUT_FILE,
    index=False
)

print("\n================================")
print("CONVERSION COMPLETED")
print("================================")

print("File:", OUTPUT_FILE)
print("Rows:", len(df))