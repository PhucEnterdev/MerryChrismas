# Christmas Website Images

Replace these placeholder assets with your own files; keep the filenames unless you also update the matching paths.

| File | Purpose | Recommended size | Format |
|---|---|---|---|
| `santa.svg` | Santa sleigh illustration | 520 x 240 px or larger | Transparent SVG |
| `house-1.svg` | Left village house | 440 x 360 px | Transparent SVG |
| `house-2.svg` | Center village house | 440 x 360 px | Transparent SVG |
| `house-3.svg` | Right village house | 440 x 360 px | Transparent SVG |
| `ngoinha1.png` | Village house illustration | 1200 x 1200 px | PNG |
| `ngoinha2.png` | Village house illustration | 4096 x 4096 px | PNG |
| `ngoinha3.png` | Village house illustration | 2500 x 2500 px | PNG |
| `christmas-tree.svg` | Main decorated tree | 840 x 1040 px | Transparent SVG |
| `hopqua1.jpg.png` | Gift box artwork (used in rotation) | 1200 x 1200 px | PNG |
| `hopqua3.png` | Gift box artwork (used in rotation) | 2000 x 2000 px | PNG |
| `hopqua4.png` | Gift box artwork (used in rotation) | 640 x 640 px | PNG |
| `couple-photo.jpg` | Photograph in the special gift | 1000 x 1250 px portrait | JPG or WebP |
| `background.png` | Optional full background | 1920 x 1080 px | PNG or WebP |

The couple photograph is controlled by `src/data/gifts.ts`. If `couple-photo.jpg` is missing, the special modal automatically shows a decorative fallback.

Gift colors and copy are centralized in `src/data/gifts.ts`. Music is loaded from `public/audio/christmas-music.mp3`; if it is absent, the music button clearly reports that no file is available.
