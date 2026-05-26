import type { APIRoute } from 'astro';
import fs from 'fs';
import path from 'path';

// Leer .env directamente
function getEnvVar(varName: string): string | undefined {
  try {
    const envPath = path.resolve(process.cwd(), '.env');
    const envContent = fs.readFileSync(envPath, 'utf-8');
    const lines = envContent.split('\n');
    for (const line of lines) {
      if (line.startsWith(varName + '=')) {
        return line.substring(varName.length + 1).trim();
      }
    }
  } catch (e) {
    console.error('Error reading .env file:', e);
  }
  return process.env[varName];
}

async function getSpotifyToken(): Promise<string> {
  const id = getEnvVar('SPOTIFY_CLIENT_ID');
  const secret = getEnvVar('SPOTIFY_CLIENT_SECRET');

  if (!id || !secret) {
    throw new Error(`Missing Spotify credentials`);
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
  return data.access_token;
}

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    console.log('[SPOTIFY API] Received POST request');
    const formData = await request.formData();
    const query = formData.get('q') as string || '';
    
    console.log('[SPOTIFY API] Query:', query);
    
    if (!query) {
      console.log('[SPOTIFY API] No query provided');
      return new Response(JSON.stringify({ error: 'Query required' }), { status: 400 });
    }

    console.log('[SPOTIFY API] Getting token...');
    const token = await getSpotifyToken();
    console.log('[SPOTIFY API] Token obtained:', token.substring(0, 10) + '...');
    
    const searchUrl = `https://api.spotify.com/v1/search?q=${encodeURIComponent(query)}&type=track&limit=10`;
    console.log('[SPOTIFY API] Search URL:', searchUrl);
    
    const response = await fetch(searchUrl, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    console.log('[SPOTIFY API] Response status:', response.status);

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Spotify API error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    
    // Mapear resultados a nuestro formato
    const tracks = (data.tracks?.items || []).map((track: any) => ({
      id: track.id,
      spotifyId: track.id,
      name: track.name,
      artist: track.artists.map((a: any) => a.name).join(', '),
      album: track.album.name,
      duration: Math.round(track.duration_ms / 1000),
      preview_url: track.preview_url,
      image: track.album.images[0]?.url,
      instrumental: false,
    }));

    console.log('[SPOTIFY API] Found', tracks.length, 'tracks');
    return new Response(JSON.stringify(tracks), { status: 200 });
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : 'Unknown error';
    console.error('[SPOTIFY API] Error:', errorMsg);
    return new Response(JSON.stringify({ error: errorMsg }), { status: 500 });
  }
};

