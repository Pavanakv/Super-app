# 🎬 Super App

A multi-feature React dashboard built as part of the Mark Anthony Ventures Frontend Assignment.

## Live Demo

https://super-app-chi-two.vercel.app/

---

## GitHub Repository

https://github.com/Pavanakv/Super-app

---

## Features

### User Registration

- User registration form
- Form validation
- Stores user information using Zustand

### Category Selection

- Select entertainment categories
- Minimum 3 categories required
- Remove selected categories
- Selected categories stored globally

### Dashboard

Personalized dashboard containing:

- User Profile
- Weather Widget
- Notes Widget (Local Storage)
- News Widget
- Countdown Timer

### Movies Page

- Displays movies according to selected categories
- Movie details modal
- OMDb API integration

---

## APIs Used

### OpenWeather API

Used to display:

- Temperature
- Wind Speed
- Humidity
- Pressure

---

### GNews API

Used for:

- Latest news headlines
- Automatic fallback news when API limit is exceeded

---

### OMDb API

Used for:

- Movie search
- Movie details
- Posters
- Ratings

---

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- React Router DOM
- Zustand
- Axios

---

## Folder Structure

```
src
 ├── assets
 ├── components
 ├── pages
 ├── routes
 ├── services
 ├── store
 └── App.jsx
```

---

## Installation

Clone the repository

```bash
git clone https://github.com/Pavanakv/Super-app.git
```

Install dependencies

```bash
npm install
```

Run locally

```bash
npm run dev
```

Build

```bash
npm run build
```

---

## Environment Variables

Create a `.env` file.

```
VITE_OPENWEATHER_API_KEY=your_key
VITE_GNEWS_API_KEY=your_key
VITE_OMDB_API_KEY=your_key
```

---

## Assignment Requirements Covered

- React
- React Router
- Zustand State Management
- Local Storage
- API Integration
- Responsive UI
- Reusable Components
- Protected Routes
- Dashboard Widgets
- Movie Recommendation Page

---

## Future Improvements

- Dark/Light Theme
- Better Error Handling
- Search Movies
- Pagination
- Favorites
- PWA Support

---

## Author

**Pavana K V**

GitHub:
https://github.com/Pavanakv

LinkedIn:
https://www.linkedin.com/in/pavana-kv/
