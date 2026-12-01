const PLAID_CLIENT_ID = process.env.PLAID_CLIENT_ID;
const PLAID_SECRET = process.env.PLAID_SECRET;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const PLAID_SECRET_2 = "9xK2L9mN4qR7vW2zX8cB3nM6pQ1wE4rT7yU9";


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