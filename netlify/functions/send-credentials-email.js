// Sends the User ID + temporary password to an admin-created user via Resend.
// Verifies the caller is a signed-in admin before sending anything, using the
// same Firebase project the client uses (no service-account secret required):
//   1. Identity Toolkit REST "accounts:lookup" confirms the ID token and gives us the caller's uid.
//   2. Firestore REST GET on users/{uid}, authenticated as that caller, returns their role
//      (Firestore enforces firestore.rules on this request, same as the client SDK would).

const IDENTITY_TOOLKIT_URL = "https://identitytoolkit.googleapis.com/v1/accounts:lookup";
const RESEND_URL = "https://api.resend.com/emails";

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: JSON.stringify({ error: "Method not allowed" }) };
  }

  let payload;
  try {
    payload = JSON.parse(event.body || "{}");
  } catch {
    return { statusCode: 400, body: JSON.stringify({ error: "Invalid JSON body" }) };
  }

  const { email, tempPassword } = payload;
  const authHeader = event.headers.authorization || event.headers.Authorization || "";
  const idToken = authHeader.replace(/^Bearer\s+/i, "");

  if (!email || !tempPassword || !idToken) {
    return { statusCode: 400, body: JSON.stringify({ error: "Missing email, tempPassword, or auth token" }) };
  }

  const apiKey = process.env.VITE_FIREBASE_API_KEY;
  const projectId = process.env.VITE_FIREBASE_PROJECT_ID;
  const resendKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.RESEND_FROM_EMAIL;

  if (!apiKey || !projectId) {
    return { statusCode: 500, body: JSON.stringify({ error: "Firebase server config missing" }) };
  }
  if (!resendKey || !fromEmail) {
    return { statusCode: 500, body: JSON.stringify({ error: "Email service not configured (RESEND_API_KEY / RESEND_FROM_EMAIL)" }) };
  }

  const lookupRes = await fetch(`${IDENTITY_TOOLKIT_URL}?key=${apiKey}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ idToken })
  });
  if (!lookupRes.ok) {
    return { statusCode: 401, body: JSON.stringify({ error: "Invalid or expired session" }) };
  }
  const lookupData = await lookupRes.json();
  const callerUid = lookupData.users?.[0]?.localId;
  if (!callerUid) {
    return { statusCode: 401, body: JSON.stringify({ error: "Could not resolve caller identity" }) };
  }

  const profileRes = await fetch(
    `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/users/${callerUid}`,
    { headers: { Authorization: `Bearer ${idToken}` } }
  );
  if (!profileRes.ok) {
    return { statusCode: 403, body: JSON.stringify({ error: "Could not verify caller role" }) };
  }
  const profileData = await profileRes.json();
  const role = profileData.fields?.role?.stringValue;
  if (role !== "admin") {
    return { statusCode: 403, body: JSON.stringify({ error: "Only admins can invite users" }) };
  }

  const emailRes = await fetch(RESEND_URL, {
    method: "POST",
    headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: fromEmail,
      to: [email],
      subject: "Your Material Master Data Tool account",
      html: `
        <p>An administrator created an account for you on the Material Master Data Tool.</p>
        <p><strong>User ID:</strong> ${email}<br/>
        <strong>Temporary password:</strong> ${tempPassword}</p>
        <p>Sign in with these credentials — you'll be asked to set your own password right away.</p>
      `
    })
  });

  if (!emailRes.ok) {
    const errBody = await emailRes.text();
    return { statusCode: 502, body: JSON.stringify({ error: `Email provider error: ${errBody}` }) };
  }

  return { statusCode: 200, body: JSON.stringify({ sent: true }) };
};
