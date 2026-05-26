/**
 * Ejemplo de integración futura con Spotify API
 * Este archivo muestra cómo podrías integrar audio real
 * 
 * Nota: Actualmente no está implementado
 * Requiere autenticación y credenciales de Spotify
 */

// ============================================
// EJEMPLO 1: Búsqueda de canciones en Spotify
// ============================================

/*
import axios from 'axios';

const SPOTIFY_API_BASE = 'https://api.spotify.com/v1';
const SPOTIFY_CLIENT_ID = process.env.VITE_SPOTIFY_CLIENT_ID;
const SPOTIFY_CLIENT_SECRET = process.env.VITE_SPOTIFY_CLIENT_SECRET;

async function getSpotifyAccessToken() {
  try {
    const response = await axios.post('https://accounts.spotify.com/api/token', 
      'grant_type=client_credentials',
      {
        headers: {
          'Authorization': `Basic ${Buffer.from(`${SPOTIFY_CLIENT_ID}:${SPOTIFY_CLIENT_SECRET}`).toString('base64')}`,
          'Content-Type': 'application/x-www-form-urlencoded'
        }
      }
    );
    return response.data.access_token;
  } catch (error) {
    console.error('Error getting Spotify token:', error);
    throw error;
  }
}

export async function searchSpotifyTrack(trackName: string, artistName: string) {
  try {
    const token = await getSpotifyAccessToken();
    const query = `track:${trackName} artist:${artistName}`;
    
    const response = await axios.get(`${SPOTIFY_API_BASE}/search`, {
      params: {
        q: query,
        type: 'track',
        limit: 10
      },
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
    
    return response.data.tracks.items;
  } catch (error) {
    console.error('Error searching Spotify:', error);
    throw error;
  }
}
*/

// ============================================
// EJEMPLO 2: Reproducción con Spotify Web API
// ============================================

/*
// En el componente MusicPlayer.tsx:

import { useEffect, useRef } from 'react';

interface SpotifyTrack {
  id: string;
  name: string;
  artists: Array<{ name: string }>;
  album: {
    images: Array<{ url: string }>;
  };
  preview_url: string; // URL del audio
  duration_ms: number;
}

export function useSpotifyPlayer(track: SpotifyTrack) {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (!audioRef.current || !track.preview_url) return;

    audioRef.current.src = track.preview_url;
  }, [track]);

  const play = () => audioRef.current?.play();
  const pause = () => audioRef.current?.pause();
  
  return { audioRef, play, pause };
}
*/

// ============================================
// EJEMPLO 3: Información completa de canción
// ============================================

/*
export interface CompleteTrackInfo {
  // De LRCLIB
  lyrics: LyricLine[];
  
  // De Spotify
  spotifyTrack: {
    id: string;
    name: string;
    artists: Array<{ name: string; id: string }>;
    album: {
      name: string;
      images: Array<{
        url: string;
        height: number;
        width: number;
      }>;
    };
    preview_url: string;
    duration_ms: number;
    popularity: number;
  };
}

export async function getCompleteTrackInfo(trackName: string, artistName: string): Promise<CompleteTrackInfo | null> {
  // Obtener letras de LRCLIB
  const lrclibResult = await searchAndGetLyrics(trackName, artistName);
  
  // Obtener información de Spotify
  const spotifyTracks = await searchSpotifyTrack(trackName, artistName);
  
  if (!spotifyTracks || spotifyTracks.length === 0) {
    return null;
  }

  return {
    lyrics: lrclibResult.lyrics,
    spotifyTrack: spotifyTracks[0]
  };
}
*/

// ============================================
// EJEMPLO 4: Sincronización avanzada
// ============================================

/*
// Hook avanzado con Web Audio API para análisis en tiempo real

import { useEffect, useRef } from 'react';

export function useAdvancedAudioSync(audioElement: HTMLAudioElement) {
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);

  useEffect(() => {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const analyser = audioContext.createAnalyser();
    const source = audioContext.createMediaElementAudioSource(audioElement);
    
    source.connect(analyser);
    analyser.connect(audioContext.destination);

    audioContextRef.current = audioContext;
    analyserRef.current = analyser;

    return () => {
      if (audioContext.state !== 'closed') {
        audioContext.close();
      }
    };
  }, [audioElement]);

  const getFrequencyData = () => {
    if (!analyserRef.current) return null;
    
    const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
    analyserRef.current.getByteFrequencyData(dataArray);
    
    return dataArray;
  };

  return { getFrequencyData };
}
*/

// ============================================
// EJEMPLO 5: Variables de entorno necesarias
// ============================================

/*
// Crear archivo .env en la raíz del proyecto:

# SPOTIFY
VITE_SPOTIFY_CLIENT_ID=tu_client_id_de_spotify
VITE_SPOTIFY_CLIENT_SECRET=tu_client_secret_de_spotify

# YOUTUBE
VITE_YOUTUBE_API_KEY=tu_api_key_de_youtube

# APPLE MUSIC (si lo deseas)
VITE_APPLE_MUSIC_TOKEN=tu_token_de_apple_music
*/

// ============================================
// RECURSOS ÚTILES
// ============================================

/**
 * Spotify Web API:
 * https://developer.spotify.com/documentation/web-api/
 * 
 * YouTube Data API:
 * https://developers.google.com/youtube/v3
 * 
 * Web Audio API:
 * https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API
 * 
 * Audio Visualization:
 * https://github.com/janaipakos/react-audio-visualizers
 * 
 * Music Streaming Integrations:
 * - Spotify SDK: https://github.com/spotify/web-api-auth-examples
 * - YouTube Iframe API: https://developers.google.com/youtube/iframe_api_reference
 * - Apple Music Kit: https://developer.apple.com/documentation/musickit
 */

// Este archivo es solo de referencia educativa
// Para implementar, sigue la documentación oficial de cada servicio
