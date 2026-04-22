const BASE_URL = process.env.DIRECTUS_URL ?? 'http://localhost:8055';

let token: string | null = null;

export async function authenticate(email: string, password: string): Promise<void> {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });

  if (!res.ok) {
    throw new Error(`Login fallito: ${res.status} ${await res.text()}`);
  }

  const data = (await res.json()) as { data: { access_token: string } };
  token = data.data.access_token;
}

export async function post<T>(collection: string, payload: Record<string, unknown>): Promise<T> {
  if (!token) throw new Error('Client non autenticato. Chiama authenticate() prima.');

  const res = await fetch(`${BASE_URL}/items/${collection}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    throw new Error(`POST /items/${collection} fallito: ${res.status} ${await res.text()}`);
  }

  const data = (await res.json()) as { data: T };
  return data.data;
}
