const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export async function postLead(payload) {
  const response = await fetch(`${API_URL}/leads/contact`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error("Could not submit form");
  }

  return response.json();
}

export async function postNewsletter(payload) {
  const response = await fetch(`${API_URL}/leads/newsletter`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error("Could not subscribe");
  }

  return response.json();
}
