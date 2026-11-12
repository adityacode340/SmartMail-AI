import json
from collections import Counter

FILE = "dataset/additional_emails.json"

print("================================")
print("ADDITIONAL DATASET LABEL ANALYSIS")
print("================================")

with open(FILE, "r", encoding="utf-8") as f:
    data = json.load(f)

label_counts = Counter()

for email in data:
    labels = email.get("labels", [])

    for label in labels:
        label_counts[label] += 1

print("\nTotal emails:", len(data))

print("\nLabel distribution:")
print("--------------------------------")

for label, count in label_counts.most_common():
    print(f"{label:<30} {count}")

print("\nTotal unique labels:", len(label_counts))