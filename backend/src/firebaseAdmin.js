const admin = require("firebase-admin");

function getServiceAccountFromEnv() {
  // Preferred: base64 JSON in FIREBASE_SERVICE_ACCOUNT_B64
  if (process.env.FIREBASE_SERVICE_ACCOUNT_B64) {
    const json = Buffer.from(process.env.FIREBASE_SERVICE_ACCOUNT_B64, "base64").toString("utf8");
    return JSON.parse(json);
  }

  // Alternative: raw JSON in FIREBASE_SERVICE_ACCOUNT_JSON
  if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
    return JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
  }

  // Fallback: GOOGLE_APPLICATION_CREDENTIALS file path (handled by SDK automatically)
  return null;
}

if (!admin.apps.length) {
  const serviceAccount = getServiceAccountFromEnv();
  if (serviceAccount) {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
  } else {
    admin.initializeApp();
  }
}

const db = admin.firestore();

module.exports = { admin, db };

