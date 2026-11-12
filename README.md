# SmartMail-AI

SmartMail-AI is a local Gmail email classification demo. It connects to Gmail with Google OAuth, classifies recent messages into six categories, and lets users save category corrections and sender preferences.

## Features

- Gmail OAuth with read-only Gmail access
- Email categories: Education, Finance, Personal, Promotions, Shopping, and Work
- Dashboard, inbox, analytics, history, and email details
- User category feedback, with an optional sender preference
- Recent-message loading and caching to reduce Gmail API quota use

The model currently analyzes the 10 most recent emails per load. User feedback is saved locally in `backend/data/category-feedback.json`; corrections personalize results but do not retrain the shared model. Spam is not a trained model category.

## Requirements

- Node.js and npm
- Python 3.10 or newer
- A Google Cloud project with the Gmail API enabled and an OAuth 2.0 web client

## Configure Google OAuth

In Google Cloud Console, enable the Gmail API and configure the OAuth consent screen. Add this authorized redirect URI to the OAuth web client:

```text
http://localhost:5000/auth/google/callback
```

Copy `backend/.env.example` to `backend/.env`, then set `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, and a unique random `SESSION_SECRET`. Keep `backend/.env` private; it is ignored by Git.

You can generate a session secret with Node.js:

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Run the application

Start each service in a separate terminal from the project root.

### 1. Machine-learning service

```powershell
cd ML
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
python app.py
```

The service loads `ML/models/email_classifier_v3.pkl` and listens on `http://127.0.0.1:8000`.

### 2. Backend

```powershell
cd backend
npm install
npm start
```

The backend listens on `http://localhost:5000`.

### 3. Frontend

```powershell
cd frontend
npm install
npm run dev
```

Open the Vite URL shown in the terminal (normally `http://localhost:5173`) and connect Gmail.

## Model and training data

The Flask service uses a TF-IDF vectorizer and Logistic Regression model. The saved model is `ML/models/email_classifier_v3.pkl`. The prepared training dataset is `ML/dataset/final_training_emails.csv`; the validation examples are in `ML/dataset/validation_emails.csv`.

The raw Enron source file is intentionally not included because it is over 1 GB. The prepared dataset and trained model remain available for running or retraining V3. Some prepared data uses heuristic labels, and the small validation set should not be treated as a guarantee of real-world accuracy.

## Local demo scope

This project is configured for local demonstration. It uses an in-memory Express session store and local JSON feedback storage. A public deployment would need production session storage, HTTPS and deployment-specific OAuth URLs, and a review of data handling and security settings.
