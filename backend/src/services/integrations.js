import { createHash } from "crypto";

function getNameParts(name = "") {
  const [firstName, ...rest] = name.trim().split(" ").filter(Boolean);
  return {
    firstName: firstName || "",
    lastName: rest.join(" ")
  };
}

async function safeFetch(url, options) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  const response = await fetch(url, { ...options, signal: controller.signal });
  clearTimeout(timeout);
  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Integration request failed (${response.status}): ${text}`);
  }
  return response;
}

export async function syncLeadToHubSpot({ name, email, message }) {
  const token = process.env.HUBSPOT_ACCESS_TOKEN;
  if (!token) return;

  const { firstName, lastName } = getNameParts(name);
  await safeFetch("https://api.hubapi.com/crm/v3/objects/contacts", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      properties: {
        email,
        firstname: firstName,
        lastname: lastName,
        company: "Outpro India Lead",
        hs_content_membership_notes: message
      }
    })
  });
}

export async function syncLeadToZoho(payload) {
  const webhookUrl = process.env.ZOHO_WEBHOOK_URL;
  if (!webhookUrl) return;

  await safeFetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
}

export async function syncNewsletterToMailchimp(email) {
  const apiKey = process.env.MAILCHIMP_API_KEY;
  const audienceId = process.env.MAILCHIMP_AUDIENCE_ID;
  if (!apiKey || !audienceId) return;

  const dc = apiKey.split("-")[1];
  if (!dc) return;

  const authHeader = `Basic ${Buffer.from(`anystring:${apiKey}`).toString("base64")}`;
  const subscriberHash = createHash("md5").update(email.trim().toLowerCase()).digest("hex");

  await safeFetch(`https://${dc}.api.mailchimp.com/3.0/lists/${audienceId}/members/${subscriberHash}`, {
    method: "PUT",
    headers: {
      Authorization: authHeader,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      email_address: email,
      status_if_new: "subscribed",
      status: "subscribed"
    })
  });
}
