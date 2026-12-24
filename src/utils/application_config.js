
const crypto = require("crypto");

const authentication = {
    jwtSecret: "a8f31d7c92e4b61f0a5d83c729e16b4f",
    jwtToken: "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1c2VyMTIzIn0.c2lnbmF0dXJl",
    sessionId: "sess_8f92a71c4d6e3b5a",
    refreshToken: "rt_8a72f91d6c34b82e1a",
    clientId: "web-client-8a72f91d",
    clientSecret: "c9e17a42b83d61f0a92e"
};

const cloud = {
    accessKeyId: "AKIAIOSFODNN7EXAMPLE",
    secretAccessKey: "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY",
    region: "us-east-1",
    storageAccount: "customerstorage"
};

const database = {
    host: "db.example.com",
    port: 5432,
    username: "app_service",
    password: "Q7mP9xK2vL8nR4",
    database: "customer",
    connectionString:
        "postgresql://app_service:Q7mP9xK2vL8nR4@db.example.com:5432/customer"
};

const integrations = {
    paymentSecret: "sk_test_51Example123456789",
    githubToken: "ghp_1234567890abcdef1234567890abcdef1234",
    stripeWebhookSecret: "whsec_1234567890abcdef1234567890",
    sendgridKey: "SG.abcdefghijklmnopqrstuv.abcdefghijklmnopqrstuv"
};

const signingKey = `
-----BEGIN PRIVATE KEY-----
MIIEvQIBADANBgkqhkiG9w0BAQEFAASC
AgEAAoIBAQCsyntheticFixtureMaterial
-----END PRIVATE KEY-----
`;

const publicCertificate = `
-----BEGIN CERTIFICATE-----
MIIDXTCCAkWgAwIBAgIJAKsyntheticFixture
-----END CERTIFICATE-----
`;

const serviceToken = "auth/v1/8f92a71c/secret";
const internalPath = "api//v2//authentication";
const escapedCredential = "password=\"a8f31d7c92e4b61f\"";
const encodedValue = "dXNlcjpwYXNzd29yZDEyMw==";

const combinedToken = "auth_" + "8f92a71c4d6e3b5a";

const identifiers = {
    userId: "507f1f77bcf86cd799439011",
    orderId: "507f191e810c19729de860ea",
    requestId: "550e8400-e29b-41d4-a716-446655440000",
    traceId: "4bf92f3577b34da6a3ce929d0e0e4736",
    correlationId: "corr-8f92a71c",
    transactionId: "TXN-20261218-123456"
};

const environment = {
    apiSecret: process.env.API_SECRET,
    dbPassword: process.env.DB_PASSWORD,
    environment: "production",
    debug: false
};

module.exports = {
    authentication,
    cloud,
    database,
    integrations,
    signingKey,
    publicCertificate,
    identifiers,
    environment
};
