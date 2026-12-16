// Refresh the portfolio's publicly visible playlist snapshot on a trusted CI runner.
// Never ship Spotify client credentials or access tokens to the browser.
import { readFile, writeFile } from 'node:fs/promises';

const PLAYLIST_ID = '5wE7oVON0PUYTLSvwW3AVh';
const OUTPUT = 'src/data/spotify-tracks.json';
const clientId = process.env.SPOTIFY_CLIENT_ID;
const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
const refreshToken = process.env.SPOTIFY_REFRESH_TOKEN;

if (!clientId || !clientSecret) {
  console.log('Spotify sync not configured; add SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET as GitHub Actions secrets. Keeping existing snapshot.');
  process.exit(0);
}

async function getToken() {
  const body = refreshToken
    ? new URLSearchParams({ grant_type: 'refresh_token', refresh_token: refreshToken })
    : new URLSearchParams({ grant_type: 'client_credentials' });
  const credentials = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
  const response = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: { Authorization: `Basic ${credentials}`, 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  });
  if (!response.ok) throw new Error(`Spotify token request failed (${response.status}). Confirm your Spotify developer credentials.`);
  const payload = await response.json();
  if (!payload.access_token) throw new Error('Spotify returned no access token.');
  return payload.access_token;
}

async function readPlaylist(token) {
  const tracks = [];
  let offset = 0;
  let total = Infinity;
  while (offset < total) {
    const url = new URL(`https://api.spotify.com/v1/playlists/${PLAYLIST_ID}/items`);
    url.searchParams.set('limit', '50');
    url.searchParams.set('offset', String(offset));
    const response = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
    if (!response.ok) {
      throw new Error(`Spotify Get Playlist Items failed (${response.status}). Check app API access and playlist permissions. The existing snapshot was retained.`);
    }
    const page = await response.json();
    if (!Array.isArray(page.items)) throw new Error('Spotify response did not contain playlist items.');
    total = Number.isInteger(page.total) ? page.total : offset + page.items.length;
    for (const row of page.items) {
      const item = row.item ?? row.track;
      if (!item || item.type !== 'track' || !/^[A-Za-z0-9]{22}$/.test(item.id ?? '')) continue;
      tracks.push({
        id: item.id,
        title: item.name ?? 'Untitled',
        artist: Array.isArray(item.artists) ? item.artists.map(a => a.name).filter(Boolean).join(', ') : '',
      });
    }
    if (page.items.length === 0) break;
    offset += page.items.length;
  }
  if (tracks.length === 0) throw new Error('No playable Spotify tracks found; refusing to overwrite snapshot.');
  return tracks;
}

const token = await getToken();
const tracks = await readPlaylist(token);
const next = JSON.stringify(tracks, null, 2) + '\n';
const previous = await readFile(OUTPUT, 'utf8').catch(() => '');
if (previous === next) {
  console.log(`Spotify playlist unchanged (${tracks.length} songs). No commit needed.`);
} else {
  await writeFile(OUTPUT, next, 'utf8');
  console.log(`Spotify playlist refreshed (${tracks.length} songs). Updated snapshot for the portfolio.`);
}
