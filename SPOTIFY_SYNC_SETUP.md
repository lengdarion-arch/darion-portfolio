# Spotify playlist auto-sync setup

The portfolio uses the Spotify Embed for playback and `src/data/spotify-tracks.json` to populate its custom Shuffle / Next / Previous controls. The snapshot comes from the playlist `https://open.spotify.com/playlist/5wE7oVON0PUYTLSvwW3AVh`.

## Configure secure automatic refresh

1. Create a Spotify developer application in the [Spotify Developer Dashboard](https://developer.spotify.com/dashboard). The playlist must remain readable to the application.
2. In the GitHub repository, open **Settings → Secrets and variables → Actions → New repository secret**. Add `SPOTIFY_CLIENT_ID` and `SPOTIFY_CLIENT_SECRET` from the Spotify developer application. **Never commit these values or put them in frontend files.**
3. Open **Actions → Sync Portfolio Spotify Playlist → Run workflow**. The scheduled workflow lives on the default `main` branch and checks out `advertising-room-redraw`, the branch that publishes the portfolio.
4. Check the workflow logs. A successful changed playlist makes a new commit to `src/data/spotify-tracks.json` and triggers the normal Pages deployment. An unchanged playlist makes no commit. The schedule is every six hours (subject to GitHub scheduler delays).

The sync script also supports an optional `SPOTIFY_REFRESH_TOKEN` secret for an **authorised user token** if the app cannot read this playlist using client credentials. This needs a separate Spotify OAuth authorization process; the ChatGPT Spotify connection does **not** provide the token to GitHub.

If credentials are missing, the workflow safely keeps the existing track snapshot. If Spotify rejects playlist access (e.g. 403), the workflow fails without replacing the snapshot. Spotify's 2026 API access restrictions may affect newly created developer applications.

## Playback limitations

- Play/Pause uses the official Spotify iFrame API.
- Shuffle selects a random item from the snapshot and loads its Spotify track URI.
- Next and Previous select adjacent tracks or follow the local selection history using the same official `loadUri()` method. They do **not** control Spotify's native playback queue or your Spotify app session.
- Browsers or Spotify may prevent programmatic playback. The visitor can use the Play control on the official embedded Spotify player in the settings pop-up.
- The separate Spotify connector inside ChatGPT can control the user's own Spotify Connect session, but does not authorise the published website or its visitors.
