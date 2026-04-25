const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

async function adminFetch(path, apiKey) {
  const response = await fetch(`${API_URL}/admin${path}`, {
    headers: {
      "Content-Type": "application/json",
      "x-admin-key": apiKey
    },
    cache: "no-store"
  });

  let payload = {};
  try {
    payload = await response.json();
  } catch (error) {
    payload = {};
  }

  if (!response.ok) {
    throw new Error(payload.message || "Admin request failed.");
  }

  return payload;
}

export function fetchAdminStatus(apiKey) {
  return adminFetch("/db/status", apiKey);
}

export function fetchAdminLeads(apiKey, page = 1, limit = 10, search = "") {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
    search
  });
  return adminFetch(`/leads?${params.toString()}`, apiKey);
}

export function fetchAdminSubscribers(apiKey, page = 1, limit = 20, search = "") {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
    search
  });
  return adminFetch(`/subscribers?${params.toString()}`, apiKey);
}
