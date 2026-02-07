# Publish PREDATOR on Uptodown

Step-by-step guide to publish the PREDATOR app on [Uptodown](https://www.uptodown.dev/).

---

## Step 1: Build the APK

Run one of these in the project folder:

### Option A: EAS Build (cloud, no Android SDK needed)

```bash
npm install -g eas-cli
eas login
eas build --platform android --profile production
```

When the build finishes, download the APK from the Expo dashboard link.

### Option B: Local build

```bash
npx expo prebuild --platform android --clean
cd android
./gradlew assembleRelease
```

APK path: `android/app/build/outputs/apk/release/app-release.apk`

---

## Step 2: Go to Uptodown Developer Portal

1. Open **https://www.uptodown.dev/**
2. **Register** or **Log in** (Google or email)
3. Go to **Apps** → **Add new app**

---

## Step 3: Upload and fill the form

### Upload
- **Operating System**: Android
- **File**: Your APK (from Step 1)

### Information tab

| Field | Value |
|-------|-------|
| **Icon** | 256×256 PNG or JPEG (use `assets/icon.png` resized) |
| **Name** | PREDATOR |
| **Package name** | `com.safex.predator` (auto-filled from APK) |
| **Category** | Utilities / Tools or Security |
| **Official website** | https://yashwa39.github.io/predator/ |
| **Author** | SAFE X / Team 3 |

### Descriptions tab

**Short description** (max 70 chars):
```
Predictive real-time emergency detection and alert responses. Millisecond response to save lives.
```

**Full description** (suggested):
```
PREDATOR (Predictive Real-time Emergency Detection and Alert Response) is an innovative hazard detection and safety app by SAFE X.

Features:
• Real-time dashboard – Temperature, gas, vibration, pressure metrics
• Hazard map – Global visualization of earthquakes, fires, floods, cyclones
• AI safety guide – NLP-powered chatbot for instant safety advice
• Simulation mode – Practice hazard response and emergency drills
• Alerts center – Personalized notifications in under 20ms

Powered by edge AI and multi-modal sensors. Dark mode, multilingual support, offline capable.
```

### Screenshots tab
- Add 3–5 screenshots (1080×1920 recommended)
- Featured image: 1024×500 pixels (optional)

---

## Step 4: Submit for review

1. Click **Submit for review**
2. Uptodown’s Content team will review
3. Publishing is free; approval usually takes 1–3 days

---

## References

- [Uptodown publish guide](https://support.uptodown.com/hc/en-us/articles/360053260491-How-to-publish-an-app-on-Uptodown)
- [Uptodown Developer Portal](https://www.uptodown.dev/)
- [PREDATOR website](https://yashwa39.github.io/predator/)
