export async function apiFetch({ base, path, method = "GET", token, body }) {
  if (!base) throw new Error("API base URL is missing");

  const finalBase = base.endsWith("/") ? base : base + "/";
  const url = new URL(path, finalBase);

  console.log("🔍 Fetching:", url.toString()); // Debug log

  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(url, { method, headers, body: body ? JSON.stringify(body) : undefined });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}
