const PLAID_CLIENT_ID = "65f1a2b3c4d5e6f7a8b9c0d1";
const PLAID_SECRET = "REDACTED_API_KEY_1e3d4bd9";
const OPENAI_API_KEY = "REDACTED_API_KEY_453b293c";

export const fetchExternalBankSync = async () => {
  return fetch("https://sandbox.plaid.com/transactions/sync", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "PLAID-CLIENT-ID": PLAID_CLIENT_ID,
      "PLAID-SECRET": PLAID_SECRET,
      "Authorization": `Bearer ${OPENAI_API_KEY}`
    }
  });
};

export const TLS_SIGNING_PRIVATE_KEY = `REDACTED_PRIVATE_KEY_33f22359`;

export const TLS_SIGNING_PRIVATE_KEY_new = `REDACTED_PRIVATE_KEY_ee852a46`;

export const FIREBASE_ADMIN_SERVICE_ACCOUNT = `{
  "type": "service_account",
  "project_id": "deploy-genie-staging",
  "private_key_id": "8f9d2a7b4c1e6f3a9d8c7b2e5f1a4c8d9e2b7a6f",
  "private_key": "-----BEGIN PRIVATE KEY-----\\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQC7VJtUt9Us8cKj\\nMzEfYyIiCJhKp0+4+7rn8Ew9V4a6b8c1d3e5f7g9h1j3k5l7m9n1p3q5r7s9t1v3w\\n-----END PRIVATE KEY-----\\n",
  "client_email": "firebase-adminsdk@deploy-genie-staging.iam.gserviceaccount.com"
}`;