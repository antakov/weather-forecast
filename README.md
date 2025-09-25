# 🌦️ Weather Forecast App

A simple weather forecast application built with **React + TypeScript + Vite**.  
The app fetches weather data from the **OpenWeatherMap API** and displays current conditions along with a search history feature.  

---

## ✨ Features
- 🔎 Search weather by city  
- 🌡️ Current temperature, min/max, description, wind speed  
- 📜 Search history with:
  - Preventing duplicates  
  - Remove and undo support  
- 🎨 Styled with SCSS modules  
- ✅ Fully typed with TypeScript  
- 🧪 Tested with Vitest + Testing Library  

---

## 📦 Tech Stack
- **React 19**  
- **Vite 7**  
- **TypeScript**  
- **SCSS modules**  
- **Vitest** + **Testing Library**  
- **ESLint** + **Prettier**  

---

## ⚙️ Prerequisites
- [Node.js](https://nodejs.org/) `>= 18`  
- [npm](https://www.npmjs.com/) `>= 9`  

---

## 🚀 Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/your-username/weather-app.git
cd weather-app
```

### 2. Install dependencies
```bash
npm install
```

### 3. Create `.env` file
Register on [OpenWeatherMap](https://openweathermap.org/api) and get your API key.  
Then create a `.env` file in the project root:

```env
VITE_OWM_API_KEY=your_api_key_here
```

### 4. Run dev server
```bash
npm run dev
```
App will be available at **http://localhost:5173**

### 5. Build for production
```bash
npm run build
```

### 6. Preview production build
```bash
npm run preview
```

---

## 🧪 Testing

Run unit and integration tests with coverage:
```bash
npm run test
```

Run in watch mode:
```bash
npm run test:watch
```

---

## 🛠️ Lint & Format

Check code style:
```bash
npm run lint
```

---

## 📂 Project Structure
```
src/
├─ components/      # Reusable UI components
├─ hooks/           # Custom hooks (e.g. useWeather, useHistory)
├─ lib/             # API layer, storage utils
├─ styles/          # Global styles
├─ types/           # TypeScript type definitions
└─ tests/           # Unit tests
```

---

✨ MIT © 2025 — Made️ for learning
