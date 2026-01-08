# Quick Start Guide

## 🚀 Get Running in 3 Steps

### Step 1: Install Dependencies
```bash
pnpm install
```

### Step 2: Set Up Environment Variables

**Option A: Use the setup script (recommended)**
```bash
# Windows PowerShell
.\scripts\setup-env.ps1

# Linux/Mac
chmod +x scripts/setup-env.sh
./scripts/setup-env.sh

# Or Node.js (works everywhere)
node scripts/setup-env.js
```

**Option B: Manual setup**
Create `.env.local` files in each app directory:

- `apps/patient-web/.env.local`
- `apps/hospital-web/.env.local`
- `apps/fleet-web/.env.local`
- `apps/driver-pwa/.env.local`
- `apps/admin-web/.env.local`

### Step 3: Fill in Environment Variables

Edit each `.env.local` file. **Minimum required:**

```env
# For patient-web/.env.local
NEXT_PUBLIC_PATIENT_API_URL=http://localhost:3001
NEXT_PUBLIC_WS_URL=ws://localhost:3006

# For hospital-web/.env.local
NEXT_PUBLIC_HOSPITAL_API_URL=http://localhost:3002
NEXT_PUBLIC_WS_URL=ws://localhost:3006

# For fleet-web/.env.local
NEXT_PUBLIC_FLEET_API_URL=http://localhost:3003
NEXT_PUBLIC_WS_URL=ws://localhost:3006

# For driver-pwa/.env.local
NEXT_PUBLIC_DRIVER_API_URL=http://localhost:3004
NEXT_PUBLIC_WS_URL=ws://localhost:3006

# For admin-web/.env.local
NEXT_PUBLIC_ADMIN_API_URL=http://localhost:3005
NEXT_PUBLIC_WS_URL=ws://localhost:3006
```

### Step 4: Start Development

```bash
# Start all apps
pnpm dev

# Or start individual apps
cd apps/patient-web && pnpm dev
```

## 📋 Environment Variables Checklist

Copy this checklist and fill in your values:

### Required for All Apps
- [ ] `NEXT_PUBLIC_WS_URL` - WebSocket server URL

### App-Specific APIs
- [ ] `NEXT_PUBLIC_PATIENT_API_URL` (patient-web)
- [ ] `NEXT_PUBLIC_HOSPITAL_API_URL` (hospital-web)
- [ ] `NEXT_PUBLIC_FLEET_API_URL` (fleet-web)
- [ ] `NEXT_PUBLIC_DRIVER_API_URL` (driver-pwa)
- [ ] `NEXT_PUBLIC_ADMIN_API_URL` (admin-web)

### Optional but Recommended
- [ ] `NEXT_PUBLIC_MAP_PROVIDER` (google or mapbox)
- [ ] `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` (if using Google Maps)
- [ ] `NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN` (if using Mapbox)
- [ ] Firebase variables (for push notifications in driver-pwa)

## 🎯 What to Fill In

1. **API URLs**: Point to your backend API servers
   - Default: `http://localhost:3001` (patient), `3002` (hospital), etc.
   - Production: Your actual API domain URLs

2. **WebSocket URL**: Your WebSocket server
   - Default: `ws://localhost:3006`
   - Production: `wss://your-domain.com` (secure WebSocket)

3. **Map Provider** (optional):
   - Get Google Maps API key from: https://console.cloud.google.com/
   - Or get Mapbox token from: https://account.mapbox.com/

4. **Firebase** (for driver-pwa push notifications):
   - Get from Firebase Console: https://console.firebase.google.com/

## ✅ Verify Setup

After filling in values, verify:

1. **Check files exist:**
   ```bash
   ls apps/*/.env.local
   ```

2. **Start an app:**
   ```bash
   cd apps/patient-web
   pnpm dev
   ```

3. **Check browser:**
   - Should open at http://localhost:3001 (or port specified)
   - No console errors about missing env variables

## 🐛 Troubleshooting

**"Module not found" errors:**
```bash
pnpm install
```

**"Environment variable not found":**
- Check `.env.local` file exists in the app directory
- Restart dev server after adding env variables
- Variable names must start with `NEXT_PUBLIC_`

**Port already in use:**
- Change port in `package.json` scripts
- Or kill process using the port

**Build errors:**
```bash
pnpm clean
pnpm install
pnpm build
```

## 📚 Next Steps

1. ✅ Fill in environment variables
2. ✅ Start backend APIs
3. ✅ Test socket connections
4. ✅ Integrate map provider
5. ✅ Set up Firebase (for driver PWA)

See `SETUP.md` for detailed information.

