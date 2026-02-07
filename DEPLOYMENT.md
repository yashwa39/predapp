# PREDATOR App – Deployment Guide

This guide walks you through publishing the PREDATOR app to **Uptodown** and **Google Play Store**.

---

## 1. Build the Android APK

### Option A: EAS Build (Recommended)

1. **Install EAS CLI**:
   ```bash
   npm install -g eas-cli
   ```

2. **Login to Expo**:
   ```bash
   eas login
   ```

3. **Configure EAS** (first time only):
   ```bash
   eas build:configure
   ```

4. **Build production APK**:
   ```bash
   eas build --platform android --profile production
   ```

   The APK will be available for download from the Expo dashboard when the build completes.

### Option B: Local Build

```bash
npx expo prebuild
cd android
./gradlew assembleRelease
```

APK location: `android/app/build/outputs/apk/release/app-release.apk`

---

## 2. Publish to Uptodown

[Uptodown Developer Portal](https://www.uptodown.dev/apps)

1. Create an account or sign in at https://www.uptodown.dev/
2. Go to **Developer** / **Submit an app**
3. Fill in:
   - **App name**: PREDATOR
   - **Package**: com.safex.predator
   - **Category**: Utilities / Tools or Security
   - **Description**: Use content from README.md
4. Upload the APK file
5. Add screenshots (recommended: 1080x1920 or similar)
6. Submit for review

---

## 3. Publish to Google Play Store

1. **Create a Google Play Console account**  
   - Go to https://play.google.com/console  
   - Pay the one-time $25 registration fee  

2. **Create the app**  
   - Click “Create app”  
   - Fill in app name (PREDATOR), default language, app/package type  

3. **Set up store listing**  
   - Short description (80 chars)  
   - Full description (4000 chars)  
   - App icon: 512x512 PNG  
   - Feature graphic: 1024x500  
   - Screenshots (phone, tablet)  

4. **Build and upload**  
   - For Play Store, use AAB (Android App Bundle):  
     ```bash
     eas build --platform android --profile production
     ```  
   - In `eas.json`, change `"buildType": "apk"` to `"buildType": "app-bundle"` for production  
   - Upload the AAB file in Play Console → Production → Create new release  

5. **Content rating**  
   - Complete the questionnaire (typically suitable for all ages for this app)  

6. **Pricing & distribution**  
   - Select countries  
   - Choose free or paid  

7. **Submit for review**  
   - Submit the release for review; approval usually takes 1–3 days  

---

## 4. App Store Assets Checklist

- [ ] App icon (1024x1024)
- [ ] Splash screen
- [ ] Screenshots (phone: 1080x1920+)
- [ ] Short description
- [ ] Full description
- [ ] Privacy policy URL (if collecting user data)

---

## References

- **GitHub**: https://github.com/yashwa39/predapp
- **Website**: https://yashwa39.github.io/predator/
- **Uptodown**: https://www.uptodown.dev/apps
