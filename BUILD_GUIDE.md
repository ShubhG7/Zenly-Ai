# 🏗️ Build Guide - Zenly AI

This guide explains how to create development and production builds for Zenly AI.

## Prerequisites

Before building, make sure you have:

1. **Expo Account**: Sign up at [expo.dev](https://expo.dev)
2. **EAS CLI**: Install globally
   ```bash
   npm install -g eas-cli
   ```
3. **Backend Running**: Your backend should be accessible from the device
4. **Environment Setup**: All credentials configured

## Quick Start

### For Development Testing

#### Option 1: Expo Go (Easiest - No build needed!)

This is the fastest way to test during development:

```bash
npm start
```

Then:
- Press `i` for iOS simulator
- Press `a` for Android emulator
- Scan QR code with Expo Go app on physical device

**Note**: Expo Go has limitations with native modules. For full features, use a development build.

#### Option 2: Development Build (Recommended for Dev)

Creates a custom dev client with all your native dependencies:

```bash
# Install EAS CLI if not already installed
npm install -g eas-cli

# Login to Expo
eas login

# Configure project (first time only)
eas build:configure

# Build for both platforms
npm run dev:build

# Or build for specific platform
npm run dev:build:ios
npm run dev:build:android
```

The build will be available in your Expo dashboard. Download and install on your device.

### For Testing/Internal Distribution

```bash
# Build preview builds for internal testing
eas build --profile preview --platform all
```

### For Production

```bash
# Build production builds
eas build --profile production --platform all
```

## Build Profiles Explained

### 1. Development Profile

- **Purpose**: Development and testing
- **Features**: 
  - Development client included
  - Can load any JavaScript bundle from Expo CLI
  - Works with `npm start`
- **Distribution**: Internal only
- **Use when**: Actively developing and testing

### 2. Preview Profile

- **Purpose**: Internal testing before production
- **Features**:
  - Full production-like experience
  - Can test with real users
- **Distribution**: Internal
- **Use when**: Ready to test with team or beta users

### 3. Production Profile

- **Purpose**: App Store / Play Store releases
- **Features**:
  - Optimized builds
  - Production environment
- **Distribution**: Public
- **Use when**: Ready for release

## Build Commands

### iOS

```bash
# Development build (simulator)
eas build --profile development --platform ios

# Preview build (device)
eas build --profile preview --platform ios

# Production build
eas build --profile production --platform ios

# Submit to App Store (after production build)
eas submit --platform ios
```

### Android

```bash
# Development build
eas build --profile development --platform android

# Preview build (APK)
eas build --profile preview --platform android

# Production build (AAB for Play Store)
eas build --profile production --platform android

# Submit to Play Store
eas submit --platform android
```

### Both Platforms

```bash
# Build for all platforms
eas build --profile [profile] --platform all
```

## Configuration Files

### `eas.json`

Controls build settings:

```json
{
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal",
      "ios": { "simulator": true },
      "android": { "buildType": "apk" }
    },
    "production": {
      "ios": {},
      "android": {}
    }
  }
}
```

### `app.json`

App configuration (name, version, icons, etc.)

## Environment Variables

### Development Builds

For development builds, configure your backend URL in `src/services/api.ts`:

```typescript
const API_BASE_URL = __DEV__ 
  ? "http://YOUR_LOCAL_IP:3000"  // Your computer's IP
  : "https://your-backend-url.com";
```

**Get your local IP:**
- Mac/Linux: `ifconfig | grep "inet "`
- Windows: `ipconfig`

### Production Builds

For production, update your backend URL to point to your deployed backend.

## Building Locally (Advanced)

If you want to build on your own machine:

### iOS (Requires macOS)

```bash
# Install dependencies
cd ios
pod install
cd ..

# Build locally
eas build --profile development --platform ios --local
```

### Android

```bash
# Build locally
eas build --profile development --platform android --local
```

**Note**: Local builds require:
- Xcode (for iOS) or Android Studio (for Android)
- Additional setup and configuration

## Testing the Build

### Development Build

1. Install the dev client on your device
2. Run `npm start`
3. Scan QR code with dev client
4. App loads with live reload

### Preview/Production Build

1. Install the build on your device
2. App runs as standalone
3. No connection to Expo CLI needed

## Troubleshooting

### Build Fails

**Check:**
- Expo account is logged in
- EAS credentials are set up
- app.json is valid
- Dependencies are installed

### Can't Connect to Backend

**For physical devices:**
- Use your computer's IP, not localhost
- Ensure phone and computer are on same WiFi
- Check firewall settings

**For production:**
- Use HTTPS backend URL
- Check CORS settings on backend

### Development Build Crashes

**Check:**
- Backend is running
- Environment variables are set
- API URL is correct

### App Store Submission Issues

**Common issues:**
- Missing app icons
- Screenshots required
- Privacy policies needed
- Terms of service required

## Build Time Estimates

- **Development**: ~10-15 minutes
- **Preview**: ~15-20 minutes
- **Production**: ~20-30 minutes

These are cloud builds. Local builds vary by machine.

## Next Steps After Building

1. **Test thoroughly** on real devices
2. **Check analytics** in Firebase console
3. **Monitor crashes** in Expo dashboard
4. **Gather feedback** from test users
5. **Iterate** and rebuild as needed

## Resources

- [EAS Build Docs](https://docs.expo.dev/build/introduction/)
- [EAS Submit Docs](https://docs.expo.dev/submit/introduction/)
- [Development Builds](https://docs.expo.dev/development/introduction/)
- [Expo Dashboard](https://expo.dev)

---

**Pro Tips:**
- Use development builds for active development
- Test with preview builds before production
- Keep builds in sync with code versions
- Document version numbers for each build
- Use EAS branches for different environments

Happy building! 🚀

