import json

FILE = "dataset/additional_emails.json"

print("================================")
print("JSON DATASET INSPECTION")
print("================================")

with open(FILE, "r", encoding="utf-8") as f:
    data = json.load(f)

print("\nData type:", type(data))

if isinstance(data, list):
    print("Number of records:", len(data))

    if len(data) > 0:
        print("\nFirst record:")
        print(data[0])

        print("\nFields in first record:")
        print(data[0].keys())

elif isinstance(data, dict):
    print("\nDictionary keys:")
    print(data.keys())

    print("\nSample data:")
    print(data)