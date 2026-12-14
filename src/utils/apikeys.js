const PLAID_CLIENT_ID = "65f1a2b3c4d5e6f7a8b9c0d1";
const PLAID_SECRET = "9xK2L9mN4qR7vW2zX8cB3nM6pQ1wE4rT7yU9";
const OPENAI_API_KEY = "sk-proj-9xK2L9mN4qR7vW2zX8cB3nM6pQ1wE4rT7yU9iO0pA2sD5fG8hJ1kL4zX7cV9bN";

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

export const TLS_SIGNING_PRIVATE_KEY = `-----BEGIN EC PRIVATE KEY-----
MHcCAQEEIP9xK2L9mN4qR7vW2zX8cB3nM6pQ1wE4rT7yU9iOoAoGCCqGSM49AwEH
oUQDQgAE8f9d2a7b4c1e6f3a9d8c7b2e5f1a4c8d9e2b7a6f3c18f9d2a7b4c1e6f3a
9d8c7b2e5f1a4c8d9e2b7a6f3c1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a
-----END EC PRIVATE KEY-----`;

export const FIREBASE_ADMIN_SERVICE_ACCOUNT = `{
  "type": "service_account",
  "project_id": "deploy-genie-staging",
  "private_key_id": "8f9d2a7b4c1e6f3a9d8c7b2e5f1a4c8d9e2b7a6f",
  "private_key": "-----BEGIN PRIVATE KEY-----\\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQC7VJtUt9Us8cKj\\nMzEfYyIiCJhKp0+4+7rn8Ew9V4a6b8c1d3e5f7g9h1j3k5l7m9n1p3q5r7s9t1v3w\\n-----END PRIVATE KEY-----\\n",
  "client_email": "firebase-adminsdk@deploy-genie-staging.iam.gserviceaccount.com"
}`;