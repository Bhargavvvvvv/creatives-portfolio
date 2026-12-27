# Bhargav Joshi’s creative portfolio

A standalone portfolio built around a MiniDV camcorder. The LCD shows the cover photo and plays the 26-second introduction. The camera, timeline and chapter index control the same video. Selected work opens a filterable contact sheet beneath the camera.

## Run locally

From the repository root, run `npx --yes http-server@14.1.1 . -a 127.0.0.1 -p 8173 -c-1` and open [the preview](http://127.0.0.1:8173/). No build step is needed. Serve `index.html`, `style.css`, `work.css`, `site.js`, `work.js` and the `assets/` directory on a static host with HTTP byte ranges for video seeking. The JSON files beside the images record their origins and are unnecessary for deployment.

## Controls

| Action | On the camera or timeline | Keyboard |
| --- | --- | --- |
| Play or pause | LCD, physical keys, or transport | Space |
| Restart | Red REC key | |
| Seek | Click or drag the ruler | Left and right arrows |
| Choose a chapter | Eject key or list beside the clip name | |
| Enlarge or return | Zoom rocker or expand icon | F |
| Change color treatment | Blue star sticker | G |
| Mute | Speaker icon | M |
| Return to the cover | Power switch | Escape outside enlarged view |
| About | Name tape or About | |

The record marking is decorative. The site never records the visitor. Compact screens enlarge the video on first play. Reduced motion disables movement and transitions. The photo treatments affect only the displayed pixels. The introduction starts with its original colors.

## Assets and maintenance

- Bhargav supplied `assets/IMG_4992.JPG` and the intro. The photo outline uses a 720 × 1280 coordinate system. The locally hosted MP4 was remuxed for fast startup. The supplied Drive URL is a playback fallback.
- The MiniDV shell and Stockholm background are generated illustrations. The camera buttons and LCD align to the 1881 × 836 shell in CSS. The stills in the chapter picker and timeline previews are extracted from Bhargav’s material.
- To retime the chapter picker, update each entry in `.scenes` in chronological order. Keep the first entry at zero. Change the `data-time` value in seconds, visible time and `#t=` fragment together.
- The 53-frame hover strip is sampled at two frames per second. To replace the film, update the duration and label in the HTML, regenerate the thumbnails, then match the frame count in `previewFrame` and `.preview div`.
- Manrope, DM Mono and Caveat are served locally. The OFL licenses are in `assets/`.

## Selected work

- Link straight to the collection with `#work`. Its source links, labels, durations and counts are in `index.html`. The two reels labeled Instagram open on Instagram because their embedded players require it. The other three use Instagram’s player. The 47-minute film uses Google Drive’s player. These players require an internet connection and are loaded only when selected. The source link in each viewer remains available if a player fails.
- The six THS albums use 36 locally hosted WebP slides in the order of the supplied posts. Visitors can swipe, use the arrows or press Left and Right. Escape closes the viewer. Small print versions are used in the contact sheet.
- For a new album, add a link with its own `data-set` number and `data-size` slide count. Supply `assets/work/set-N-S.webp` for each one-based slide S and the two corresponding `-print.webp` previews. Add alt descriptions to `descriptions` in `work.js` and update the collection totals. The adjacent JSON files document the source of each image.
