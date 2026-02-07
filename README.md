# PREDATOR - Predapp

**Predictive Real-time Emergency Detection and Alert Response**

> Millisecond Response to Save Lives

A high-fidelity mobile application for global real-time emergency detection and safety navigation. By [SAFE X - Team 3](https://yashwa39.github.io/predator/).

---

## Features

- **Real-Time Dashboard** – State-specific environmental metrics (temperature, gas, vibration, pressure)
- **3D Hazard Map** – Global hazard visualization (earthquakes, fires, floods, cyclones, tsunamis)
- **AI Safety Chatbot** – NLP-powered guide with multilingual support
- **Simulation Mode** – Practice hazard response and emergency drills
- **Alerts Center** – Personalized, instant emergency notifications (<20ms)

---

## Tech Stack

- **Framework**: React Native + Expo
- **Navigation**: React Navigation (Bottom Tabs)
- **Theme**: Dark mode, high-contrast emergency colors (red/orange alerts, blue/green safe)

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Expo Go app (for testing on device)

### Install & Run

```bash
npm install
npm start
```

Then scan the QR code with Expo Go (Android) or Camera (iOS).

### Build for Android (APK)

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Build APK for Uptodown / Play Store
eas build --platform android --profile production
```

---

## Project Structure

```
predapp/
├── App.tsx                 # Main app with tab navigation
├── src/
│   ├── theme/colors.ts     # PREDATOR design system
│   └── screens/
│       ├── HomeScreen.tsx       # Dashboard
│       ├── HazardMapScreen.tsx  # 3D hazard map
│       ├── ChatbotScreen.tsx    # AI guide
│       ├── SimulationScreen.tsx # Simulation mode
│       └── AlertsScreen.tsx     # Alerts center
├── assets/
└── APP_DEVELOPMENT_PROMPT.md   # Full app spec for AI tools
```

---

## Deployment

### GitHub

- **Repo**: [yashwa39/predapp](https://github.com/yashwa39/predapp)

### Uptodown

1. Build APK with `eas build`
2. Go to [Uptodown Developer](https://www.uptodown.dev/apps)
3. Create app listing, upload APK, add screenshots & description

### Google Play Store

1. Create [Google Play Console](https://play.google.com/console) account ($25 one-time)
2. Build AAB: `eas build --platform android --profile production`
3. Create app, upload AAB, fill store listing
4. Submit for review

---

## References

- **Website**: https://yashwa39.github.io/predator/
- **Design**: Dark theme, SAFE X branding, high-tech UI

---

© 2025 PREDATOR by SAFE X – Powered by Science, Driven by Safety
