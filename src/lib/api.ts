import { authClient } from "@/lib/auth";

const API = process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:5000";

export async function api<T = any>(path: string, options: RequestInit = {}, token?: string): Promise<T> {
  const headers = new Headers(options.headers);
  if (options.body && !headers.has("Content-Type")) headers.set("Content-Type", "application/json");
  if (token) headers.set("Authorization", `Bearer ${token}`);
  const response = await fetch(`${API}/api${path}`, {
    ...options, headers, credentials: "include", cache: "no-store",
  });
  const data = await response.json().catch(() => ({ message: "Invalid server response" }));
  if (!response.ok) throw new Error(data.message || `Request failed (${response.status})`);
  return data as T;
}

export async function getToken(): Promise<string | undefined> {
  try {
    const result = await authClient.token();
    return result.data?.token || undefined;
  } catch {
    return undefined;
  }
}
