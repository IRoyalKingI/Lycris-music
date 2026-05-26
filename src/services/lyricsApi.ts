/**
 * LRCLIB API Service
 * Servicio para obtener letras sincronizadas desde la API pública de LRCLIB
 */

export interface Song {
  id: number | string;
  spotifyId?: string;
  name: string;
  artist: string;
  album: string;
  duration: number;
  instrumental: boolean;
  plainLyrics?: string;
  syncedLyrics?: string;
  preview_url?: string;
  image?: string;
}

export interface LyricLine {
  time: number;
  text: string;
}

/**
 * Parsea el formato LRC y retorna un array de líneas con timestamps
 * Formato: [MM:SS.ms]Texto de la letra
 */
export function parseLRC(lrcText: string): LyricLine[] {
  if (!lrcText) return [];

  const lines = lrcText.split('\n').filter((line) => line.trim());
  const parsed: LyricLine[] = [];

  for (const line of lines) {
    // Usar regex para extraer timestamp y texto
    const match = line.match(/\[(\d{2}):(\d{2})\.(\d{2,3})\](.*)/);

    if (match) {
      const minutes = parseInt(match[1], 10);
      const seconds = parseInt(match[2], 10);
      const milliseconds = parseInt(match[3].padEnd(3, '0'), 10);

      const timeInSeconds = minutes * 60 + seconds + milliseconds / 1000;
      const text = match[4].trim();

      if (text) {
        parsed.push({
          time: timeInSeconds,
          text: text,
        });
      }
    }
  }

  return parsed;
}

/**
 * Busca canciones en Spotify usando el endpoint /api/spotify/search (POST)
 */
export async function searchSongs(query: string, artist?: string): Promise<Song[]> {
  // Primero buscar en LRCLIB (siempre funciona, no necesita API keys)
  const lrcResults = await searchLRCLIB(query, artist);
  
  if (lrcResults.length > 0) {
    return lrcResults;
  }

  // Si LRCLIB no tiene resultados, intentar Spotify (aunque probablemente falle por credenciales)
  try {
    const searchQuery = artist ? `${query} ${artist}` : query;
    
    const formData = new FormData();
    formData.append('q', searchQuery);
    
    const response = await fetch('/api/spotify/search', {
      method: 'POST',
      body: formData,
    });

    if (response.ok) {
      const data = await response.json();
      if (Array.isArray(data) && data.length > 0) {
        return data;
      }
    }
  } catch (error) {
    console.log('Spotify search failed, using LRCLIB results:', error);
  }

  // Retornar resultados de LRCLIB
  return lrcResults;
}

/**
 * Búsqueda fallback en LRCLIB (si Spotify no funciona)
 */
async function searchLRCLIB(query: string, artist?: string): Promise<Song[]> {
  try {
    const params = new URLSearchParams();
    params.append('track_name', query);
    if (artist) {
      params.append('artist_name', artist);
    }

    const response = await fetch(`https://lrclib.net/api/search?${params.toString()}`);

    if (!response.ok) {
      throw new Error(`Error en LRCLIB: ${response.status}`);
    }

    const data = await response.json();
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error('Error en búsqueda LRCLIB:', error);
    return [];
  }
}

/**
 * Obtiene la canción por ID de LRCLIB
 */
export async function getSongById(id: number): Promise<Song | null> {
  try {
    const response = await fetch(`https://lrclib.net/api/get/${id}`);

    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      throw new Error(`Error obteniendo canción: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error obteniendo canción:', error);
    return null;
  }
}

/**
 * Obtiene las letras sincronizadas de una canción
 */
export async function getSyncedLyrics(id: number): Promise<LyricLine[]> {
  try {
    const song = await getSongById(id);
    if (!song || !song.syncedLyrics) {
      return [];
    }
    return parseLRC(song.syncedLyrics);
  } catch (error) {
    console.error('Error obteniendo letras sincronizadas:', error);
    return [];
  }
}

/**
 * Busca una canción y obtiene sus letras sincronizadas
 */
export async function searchAndGetLyrics(
  trackName: string,
  artistName: string
): Promise<{
  song: Song | null;
  lyrics: LyricLine[];
}> {
  try {
    // Primero buscar en LRCLIB para obtener el ID correcto
    const lrcSongs = await searchLRCLIB(trackName, artistName);

    if (lrcSongs.length === 0) {
      return { song: null, lyrics: [] };
    }

    const searchResult = lrcSongs[0];
    let song = searchResult;
    let lyrics: LyricLine[] = [];

    // Obtener la canción completa con syncedLyrics usando el ID
    if (typeof searchResult.id === 'number') {
      const fullSong = await getSongById(searchResult.id);
      if (fullSong) {
        song = fullSong;
        // Parsear las letras sincronizadas
        if (fullSong.syncedLyrics) {
          lyrics = parseLRC(fullSong.syncedLyrics);
          console.log('[LYRICS] Letras cargadas:', lyrics.length, 'líneas');
        } else {
          console.log('[LYRICS] La canción no tiene letras sincronizadas');
        }
      }
    }

    return { song, lyrics };
  } catch (error) {
    console.error('Error en búsqueda:', error);
    return { song: null, lyrics: [] };
  }
}
