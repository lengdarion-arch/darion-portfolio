# Spotify Connect setup for the public portfolio

The **Curated** hi-fi panel supports Spotify OAuth Authorization Code with PKCE plus the official Web Playback SDK. Both are entirely optional: visitors can still use the official Spotify preview and the copyright-free recordings.

## One-time owner setup

1. Create an app in the [Spotify Developer Dashboard](https://developer.spotify.com/dashboard). Do not use the ChatGPT Spotify connector credentials; those belong to another app.
2. Register the exact HTTPS redirect URI: `https://lengdarion-arch.github.io/darion-portfolio/` (including the trailing slash). Spotify requires an exact match.
3. In [GitHub repository Actions variables](https://github.com/lengdarion-arch/darion-portfolio/settings/variables/actions), add a **repository variable** named `VITE_SPOTIFY_CLIENT_ID` with the app's Client ID. The Client ID is public; **never** store a Client Secret in browser code or this variable.
4. Re-run the **Portfolio Pages** workflow on the `advertising-room-redraw` branch to bundle that public Client ID.
5. If the app is in Spotify's Personal tier, add any eligible test visitors under the app's Spotify User Management (maximum access currently limited by Spotify). Broader public usage requires appropriate Spotify approval. Spotify Premium and compatible browsers are required for full in-portfolio Web Playback SDK streaming.

## Visitor experience

The hi-fi Curated tab places the **Connect Spotify** button above the preview. Pressing it redirects to Spotify's official permission screen and then back to this same portfolio URL. The app validates the PKCE verifier and state, stores session tokens only in the browser tab's session storage, restores the account on refresh, and refreshes an expired access token when needed. This avoids storing tokens on the portfolio's backend or exposing a Client Secret.

When the user is authorized, has Spotify Premium, and the Web Playback SDK starts successfully, the room's existing play/pause, shuffle, next and previous controls use the full player instead of previews. If a condition is not met, the official embed and copyright-free radio remain available.

First-time consent cannot happen automatically. Signing into Spotify in another app does not authorize this portfolio. Signing in here does **not** bypass Spotify's account, licensing, tier, browser, or developer-app restrictions.

## Troubleshooting

- `INVALID_CLIENT` or `INVALID_REDIRECT_URI`: check the Client ID and the exact trailing-slash redirect URI.
- Visitor gets `403`: check Spotify User Management / tier eligibility and account Premium status.
- SDK never becomes ready: enable protected-content playback in the browser, check autoplay and privacy extensions, or use the official playlist.
- Session only restores in the current browser tab because PKCE tokens are intentionally kept in `sessionStorage`; this avoids unnecessarily persisting sensitive tokens on shared devices.

Official references: https://developer.spotify.com/personal/documentation/web-api/concepts/authorization-code-pkce-flow and https://developer.spotify.com/personal/documentation/web-api/concepts/access-tiers
