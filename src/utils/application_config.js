
const config = {
    application: {
        name: "customer-management-service",
        environment: "production",
        supportEmail: "support@acme-example.com",
        adminEmail: "john.smith@acme-example.com",
        notificationEmail: "alerts@acme-example.com"
    },

    authentication: {
        jwtSecret: "8f92a71c4d6e3b5a9f0123456789abcd",
        jwtToken: "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1c2VyMTIzIn0.c2lnbmF0dXJl",
        sessionId: "sess_8f92a71c4d6e3b5a",
        refreshToken: "rt_8a72f91d6c34b82e1a",
        clientId: "web-client-8a72f91d",
        clientSecret: "c9e17a42b83d61f0a92e"
    },

    database: {
        host: "db.example.com",
        port: 5432,
        username: "customer_service",
        password: "Q7mP9xK2vL8nR4",
        database: "customer_management",
        connectionString:
            "postgresql://customer_service:Q7mP9xK2vL8nR4@db.example.com:5432/customer_management"
    },

    integrations: {
        awsAccessKeyId: "AKIAIOSFODNN7EXAMPLE",
        awsSecretAccessKey:
            "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY",

        githubToken:
            "ghp_1234567890abcdef1234567890abcdef1234",

        stripeSecretKey:
            "sk_test_51Example123456789",

        sendgridApiKey:
            "SG.abcdefghijklmnopqrstuv.abcdefghijklmnopqrstuv",

        webhookSecret:
            "whsec_1234567890abcdef1234567890"
    }
};

const privateKeyConfig = {
    private_key:
        "-----BEGIN PRIVATE KEY-----\\n" +
        "MIIEvQIBADANBgkqhkiG9w0BAQEFAASC\\n" +
        "AgEAAoIBAQC7VJtUt9Us8cKj\\n" +
        "-----END PRIVATE KEY-----\\n"
};

const signingKey = `
-----BEGIN RSA PRIVATE KEY-----
MIIEowIBAAKCAQEAexampleFixtureMaterial
-----END RSA PRIVATE KEY-----
`;

// Single-escaped newline
const escapedKey =
    "-----BEGIN PRIVATE KEY-----\n" +
    "MIIEvQIBADANBgkqhkiG9w0BAQEFAASC\n" +
    "-----END PRIVATE KEY-----\n";

const specialValues = {
    singleSlash: "authentication/v1/private/key",
    doubleSlash: "authentication//v1//private//key",
    backslash: "authentication\\v1\\private\\key",
    encoded: "dXNlcjpwYXNzd29yZDEyMw==",
    hexValue: "8f92a71c4d6e3b5a9f0123456789abcd"
};

const employee = {
    name: "John Smith",
    email: "john.smith@acme-example.com",
    managerEmail: "sarah.jones@acme-example.com",
    employeeId: "EMP-2026-1045",
    userId: "507f1f77bcf86cd799439011"
};

const requestId = "550e8400-e29b-41d4-a716-446655440000";
const traceId = "4bf92f3577b34da6a3ce929d0e0e4736";
const transactionId = "TXN-20261218-123456";

const apiSecret = process.env.API_SECRET;
const dbPassword = process.env.DB_PASSWORD;

module.exports = {
    config,
    privateKeyConfig,
    signingKey,
    escapedKey,
    specialValues,
    employee,
    requestId,
    traceId,
    transactionId,
    apiSecret,
    dbPassword
};
