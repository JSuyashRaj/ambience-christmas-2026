# Ambience Courtyard Christmas Website

A lightweight, responsive website prototype with the sponsor row, nativity theme, KJV Bible reader, and carol lyrics area.

## Preview locally

Run a local static server from this folder (for example, `python -m http.server 8000`) and open `http://localhost:8000`.

The Bible reader loads KJV chapters from bible-api.com and therefore needs an internet connection. Carol entries are read from `carols.json`.

## Add a carol

Add objects to `carols.json` in this format:

```json
[
  {
    "title": "Amazing Grace",
    "language": "English",
    "lyrics": "First line...\nSecond line..."
  }
]
```

Keep valid JSON. No account or admin dashboard is included.
