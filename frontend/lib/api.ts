const API_BASE = "";

async function fetchApi(endpoint: string, options: RequestInit = {}) {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const data = await response.json();
  
  if (!response.ok) {
    throw new Error(data.error || "Request failed");
  }
  
  return data;
}

export const authApi = {
  signUp: (email: string, password: string, role: "student" | "verifier") =>
    fetchApi("/api/auth/signup", {
      method: "POST",
      body: JSON.stringify({ email, password, role }),
    }),

  signIn: (email: string, password: string) =>
    fetchApi("/api/auth/signin", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),

  signInWithGoogle: (role: "student" | "verifier" = "student") =>
    fetchApi("/api/auth/google", {
      method: "POST",
      body: JSON.stringify({ role }),
    }),

  signOut: () =>
    fetchApi("/api/auth/signout", {
      method: "POST",
    }),

  updateRole: (role: "student" | "verifier") =>
    fetchApi("/api/auth/role", {
      method: "POST",
      body: JSON.stringify({ role }),
    }),
};

export const userApi = {
  getProfile: () =>
    fetchApi("/api/user/profile", {
      method: "GET",
    }),
};
