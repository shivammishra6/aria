
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export async function getOrders() {
  const response = await fetch(`${API_BASE_URL}/api/orders`);

  if (!response.ok) {
    throw new Error(`Failed to fetch orders (${response.status})`);
  }

  return response.json();
}

export async function saveCall(call) {
  const response = await fetch(`${API_BASE_URL}/api/calls`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(call),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to save call.");
  }

  return data.call;
}

export async function getCalls() {
  const response = await fetch(`${API_BASE_URL}/api/calls`);

  if (!response.ok) {
    throw new Error(`Failed to fetch calls (${response.status})`);
  }

  const data = await response.json();
  return data.calls;
}