import type { APIRoute } from 'astro';
import { getAccessToken } from '../../../lib/spotify';

export const GET: APIRoute = async () => {
  try {
    console.log('🔍 Testing Spotify token...');
    const token = await getAccessToken();
    
    console.log(`✅ Token obtained: ${token.substring(0, 20)}...`);
    
    // Probar con un endpoint simple
    const testResponse = await fetch('https://api.spotify.com/v1/me', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!testResponse.ok) {
      const errorText = await testResponse.text();
      console.error(`❌ Spotify API test failed ${testResponse.status}:`, errorText);
      return new Response(JSON.stringify({ 
        success: false, 
        status: testResponse.status,
        error: errorText 
      }), { status: 500 });
    }

    const data = await testResponse.json();
    return new Response(JSON.stringify({ 
      success: true, 
      message: 'Token is valid!',
      data 
    }), { status: 200 });
  } catch (error) {
    console.error('❌ Error testing token:', error);
    const errorMsg = error instanceof Error ? error.message : 'Unknown error';
    return new Response(JSON.stringify({ 
      success: false, 
      error: errorMsg 
    }), { status: 500 });
  }
};
