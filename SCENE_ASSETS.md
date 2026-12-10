# Approved room artwork

Place six approved WebP screenshots under `public/scenes/`: `main-office.webp`, `video-room.webp`, `ux-room.webp`, `photo-room.webp`, `advertising-room.webp`, and `research-room.webp`.

`src/rooms/ApprovedScenes.jsx` preserves the room perspective by displaying the approved compositions as a single backplate with accessible SVG interaction regions. If an image is missing, the original vector room is used until the asset is uploaded. Do not add duplicate room labels over the images.

Maintain project details in `src/data/projects.js`; original photographic and video work belongs in `public/media/`.