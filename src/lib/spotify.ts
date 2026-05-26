import dotenv from 'dotenv';

// Cargar variables de .env
dotenv.config();

let cached: { token: string; expiresAt: number } | null = null;

async function fetchNewToken(): Promise<string> {
  const id = process.env.SPOTIFY_CLIENT_ID;
  const secret = process.env.SPOTIFY_CLIENT_SECRET;

  if (!id || !secret) {
    throw new Error(`Missing credentials - ID: ${!!id}, Secret: ${!!secret}`);
  }

  const resp = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      Authorization: 'Basic ' + Buffer.from(`${id}:${secret}`).toString('base64'),
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: 'grant_type=client_credentials',
  });

  if (!resp.ok) {
    const txt = await resp.text();
    throw new Error(`Spotify token error: ${resp.status} ${txt}`);
  }

  const data = await resp.json();
  const expiresIn = data.expires_in || 3600;
  cached = { token: data.access_token, expiresAt: Date.now() + (expiresIn - 60) * 1000 };
  return cached.token;
}

export async function getAccessToken(): Promise<string> {
  if (cached && Date.now() < cached.expiresAt) return cached.token;
  return await fetchNewToken();
}

export default { getAccessToken };
