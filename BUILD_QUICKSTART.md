# ⚡ Quick Build Guide

## Fastest Way to Start (Development)

### 1. Using Expo Go (No Build Required!)

```bash
npm start
```

Then press `i` for iOS or `a` for Android!

**Limitation**: Expo Go has limited native module support.

---

## For Full Development Experience

### Prerequisites

```bash
# Install EAS CLI globally
npm install -g eas-cli

# Login to your Expo account
eas login
```

### Build Development Client

```bash
# Build for both platforms
npm run dev:build

# OR build for one platform
npm run dev:build:ios      # iOS only
npm run dev:build:android  # Android only
```

**Wait ~15 minutes** for build to complete on Expo servers.

### Install on Device

1. Go to [expo.dev/builds](https://expo.dev/builds)
2. Download the latest development build
3. Install on your device/simulator
4. Run `npm start` to connect

---

## Important Notes

### Before Building

✅ Backend is accessible from your device
✅ Environment variables are configured
✅ Firebase credentials are set up

### For Physical Devices

Update `src/services/api.ts`:

```typescript
const API_BASE_URL = "http://YOUR_COMPUTER_IP:3000";
```

Find your IP:
- Mac/Linux: `ifconfig | grep "inet "`
- Windows: `ipconfig`

---

## Full Documentation

See [BUILD_GUIDE.md](./BUILD_GUIDE.md) for comprehensive build instructions.

---

**Recommended Flow:**
1. Start with Expo Go (`npm start`) for quick testing
2. Build dev client when you need native features
3. Build preview for internal testing
4. Build production for App Store release

Happy building! 🚀

