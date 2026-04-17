# Weather ForeCasts App

A mobile weather app built with React Native and Expo, designed from a Figma UI.

---

## Screens

| Screen | Description |
|---|---|
| **Onboarding** | Welcome screen with a Get Started button |
| **Home** | Current weather, house illustration, and hourly forecast |
| **Forecast** | 7-day forecast, air quality, sunrise and UV index |

---

## Tech Stack

- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/)
- [React Navigation](https://reactnavigation.org/) — screen navigation
- [Expo Linear Gradient](https://docs.expo.dev/versions/latest/sdk/linear-gradient/) — gradient backgrounds
- [Expo Vector Icons](https://icons.expo.fyi/) — icons

---

## Project Structure

```
weather-expo-app/
├── App.tsx                        # App entry — navigation container
├── index.ts                       # Registers the root component
├── src/
│   ├── assets/images/             # All image files (PNG)
│   ├── constants/index.ts         # Image exports used across screens
│   ├── navigations/Navigation.tsx # Stack navigator — registers all screens
│   ├── screens/
│   │   ├── onBoard.screen.tsx     # Screen 1 — Welcome
│   │   ├── home.screen.tsx        # Screen 2 — Current Weather
│   │   └── forecast.screen.tsx   # Screen 3 — 7-Day Forecast
│   └── utils/theme.ts             # Shared color constants
```

---

## Getting Started

**1. Clone the repository**
```bash
git clone https://github.com/your-username/weather-expo-app.git
cd weather-expo-app
```

**2. Install dependencies**
```bash
npm install
```

**3. Start the app**
```bash
npx expo start -c
```

Then press:
- `w` to open in the **web browser**
- `a` to open on an **Android emulator**
- `i` to open on an **iOS simulator**
- Scan the QR code with **Expo Go** on your phone

---

## Design Reference

UI designed in Figma — [Weather App Community](https://www.figma.com/design/filjYLXxdu7KFQfs39h3r6/Weather-app--Community-)
