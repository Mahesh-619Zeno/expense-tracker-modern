const PLAID_CLIENT_ID = "REDACTED_API_KEY_47a4fd78";
const PLAID_SECRET = process.env.PLAID_SECRET;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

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