# Gorillaz-Not-Affiliated
This is one of my projects where we were tasked with creating a website about something we like.

A static fan site about Gorillaz built with HTML, CSS and vanilla JavaScript.

## Sections
- **Cover** – full-width hero that crossfades the cover art every 4 seconds.
- **Meet the Makers** – Damon Albarn and Jamie Hewlett.
- **The Band** – the Kong Studio rooms; click a room to open it (the URL hash updates, e.g. `#room-murdoc`).
- **My Favorite Collaborations** – six favorite features; clicking a card opens the track on YouTube Music.
- **Albums: Phase 1-8** – interactive carousel; click a side album (or use the arrows / swipe) to browse, click the center album to open its full album on YouTube.

## How to view
Open `index.html` directly, or serve the folder:

```
python -m http.server 5500
```

then visit http://127.0.0.1:5500/index.html

## Files
- `index.html` – page markup
- `styles.css` – all styling (dark theme, accent yellow, responsive layout)
- `script.js` – hero slideshow, room modal, album carousel
- `Imgs/` – images used across the page
