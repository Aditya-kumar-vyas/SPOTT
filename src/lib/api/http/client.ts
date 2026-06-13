const BASE_URL = process.env.EXPO_PUBLIC_API_URL;

/** Thin fetch wrapper for the future Spott REST API. Raw JSON is mapped to domain types in mappers.ts. */
export async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...init?.headers },
  });

  if (!res.ok) {
    throw new Error(`Spott API error ${res.status}: ${path}`);
  }

  return (await res.json()) as T;
}
