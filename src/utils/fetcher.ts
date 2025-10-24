export const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:7000";


export async function apiFetch(path: string, opts: RequestInit = {}) {
const url = API_BASE + path;
const res = await fetch(url, {
headers: { 'Content-Type': 'application/json' },
...opts,
});
const text = await res.text();
let json;
try { json = text ? JSON.parse(text) : null; } catch { json = text; }
if (!res.ok) {
throw new Error(json?.message || res.statusText || 'API error');
}
return json;
}