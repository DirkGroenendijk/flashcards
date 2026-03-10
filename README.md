# Mandarin Vocabulary Flashcards

Single-page study app for personal Mandarin vocabulary review.

## Features

- Mandarin to English and English to Mandarin practice
- Chinese characters plus pinyin on the Mandarin side
- Three textbook levels: Mandarin Beginner 1, 2, and 3
- Wrong-card queue and manual flagging
- Shuffle, filtering by level, progress stats, and flagged/wrong-card review
- Browser speech synthesis for pronunciation
- Manual card editing with local persistence

## Run

Because this app has no build step, any static server works.

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## Notes

- Data is stored in `localStorage` in the browser.
- The app currently starts with the imported `Mandarin Beginner 1` list from your provided photo.
- New cards are meant to be added by updating the deck in Codex rather than through the app UI.
