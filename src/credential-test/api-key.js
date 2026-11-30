const PLAID_CLIENT_ID = import.meta.env.VITE_PLAID_CLIENT_ID;
const PLAID_SECRET = import.meta.env.VITE_PLAID_SECRET;
const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY;

export const fetchExternalBankSync = async () => {
  return fetch("https://sandbox.plaid.com/transactions/sync", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "PLAID-CLIENT-ID": PLAID_CLIENT_ID,
      "PLAID-SECRET": PLAID_SECRET
    },
    body: JSON.stringify({ access_token, cursor })
  });
};