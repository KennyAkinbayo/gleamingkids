const API_BASE_URL = "http://localhost:5000/api";

// Subscribers are notified only when a protected request reports an expired session.
const sessionExpiredListeners = new Set();

export function subscribeToSessionExpiration(listener) {
  sessionExpiredListeners.add(listener);
  return () => sessionExpiredListeners.delete(listener);
}

function isAuthenticationEndpoint(endpoint) {
  const path = endpoint.split("?")[0];
  return path === "/auth" || path.startsWith("/auth/");
}

export async function apiRequest(endpoint, options = {}) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    // Login failures and the initial /auth/me check must not signal an expired session.
    if (response.status === 401 && !isAuthenticationEndpoint(endpoint)) {
      sessionExpiredListeners.forEach((listener) => listener());
    }
    throw new Error(data.message || "Something went wrong");
  }

  return data;
}
