# Ceylon Travel

Interactive Sri Lanka travel and boutique stay web application built with HTML, CSS, Vanilla JavaScript (ES Modules), and Firebase.

## Features

- **Editorial Landing Page (`index.html`)**: Full-screen Sri Lanka hero slideshow, parallax mist and cloud layers, custom cursor micro-interactions, interactive date and guest selector, and shared-element photo transitions into stay detail views.
- **Where to Go Guide (`where-to-go.html`)**: Filter Sri Lankan destinations by region and monsoon season, explore 7/10/14-day itinerary timelines, and pin stops to a custom route.
- **Firebase Guest Accounts (`guest-auth.js`, `firebase-config.js`)**: Email/password guest sign-up, sign-in, and display-name editing via Firebase Authentication and Cloud Firestore, displaying the signed-in guest's name live across the navbar, welcome badge, and booking card.
- **Ceylon Horizon Preloader (`loader.js`)**: Animated SVG compass and sunrise preloader with progress tracking, skip intro control, and menu replay/toggle options.

## Local Development

Run any static HTTP server from the project root:

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8000` in your browser.

## Project Structure

- `index.html` — Landing page, stay listings, and booking detail view
- `where-to-go.html` — Destination guide, season filter, and itinerary planner
- `guest-auth.js` — Firebase Authentication & Firestore guest profile UI
- `firebase-config.js` — Firebase Web App configuration
- `loader.js` — Creative website preloader and menu toggle
- `images/` — Local photography assets
