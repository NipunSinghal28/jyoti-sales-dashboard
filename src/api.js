// Use this helper in your dashboard components.
export async function getJson(path) {
  const response = await fetch(`${import.meta.env.BASE_URL}api/${path}`);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}
