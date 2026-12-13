import { Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Web (live site and `netlify dev` on 8888): same address, so a relative path works.
// Opened from Expo directly (port 8081): send requests to netlify dev on 8888.
// Phone app: set EXPO_PUBLIC_API_BASE to your live site, e.g. https://shadowsphere.netlify.app
const API_BASE =
  process.env.EXPO_PUBLIC_API_BASE ??
  (Platform.OS === "web" && typeof window !== "undefined" && window.location.port === "8081"
    ? "http://localhost:8888"
    : "");

const TOKEN_KEY = "shadowsphere_token";

export const saveToken = (token) => AsyncStorage.setItem(TOKEN_KEY, token);
export const loadToken = () => AsyncStorage.getItem(TOKEN_KEY);
export const clearToken = () => AsyncStorage.removeItem(TOKEN_KEY);

// Calls one of the Netlify functions. Returns { ok, status, data }.
export async function api(name, { method = "GET", body } = {}) {
  const token = await loadToken();
  const headers = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = `Bearer ${token}`;

  try {
    const res = await fetch(`${API_BASE}/.netlify/functions/${name}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
    let data = {};
    try {
      data = await res.json();
    } catch {
      // not JSON (for example a 404 page)
    }
    return { ok: res.ok, status: res.status, data };
  } catch {
    return { ok: false, status: 0, data: { error: "Can't reach the server. Check your connection." } };
  }
}
