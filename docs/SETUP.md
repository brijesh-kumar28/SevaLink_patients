# SevaLink Frontend - Setup Guide

## Quick Start

1. **Install dependencies**
   ```bash
   pnpm install
   ```

2. **Set up environment variables**
   
   Copy the example env files and fill in your values:
   
   ```bash
   # For each app, copy .env.example to .env.local
   cp apps/patient-web/.env.example apps/patient-web/.env.local
   cp apps/hospital-web/.env.example apps/hospital-web/.env.local
   cp apps/fleet-web/.env.example apps/fleet-web/.env.local
   cp apps/driver-pwa/.env.example apps/driver-pwa/.env.local
   cp apps/admin-web/.env.example apps/admin-web/.env.local
   ```

3. **Fill in environment variables**

   Edit each `.env.local` file with your actual values:

   **Required for all apps:**
   - `NEXT_PUBLIC_WS_URL` - WebSocket server URL (e.g., `ws://localhost:3006`)

   **App-specific APIs:**
   - `apps/patient-web/.env.local`: `NEXT_PUBLIC_PATIENT_API_URL`
   - `apps/hospital-web/.env.local`: `NEXT_PUBLIC_HOSPITAL_API_URL`
   - `apps/fleet-web/.env.local`: `NEXT_PUBLIC_FLEET_API_URL`
   - `apps/driver-pwa/.env.local`: `NEXT_PUBLIC_DRIVER_API_URL`
   - `apps/admin-web/.env.local`: `NEXT_PUBLIC_ADMIN_API_URL`

   **Optional (but recommended):**
   - `NEXT_PUBLIC_MAP_PROVIDER` - `google` or `mapbox`
   - `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` - Your Google Maps API key
   - Firebase variables (for push notifications)

4. **Start development servers**

   ```bash
   # Start all apps at once
   pnpm dev

   # Or start individual apps
   cd apps/patient-web && pnpm dev
   ```

## Environment Variables Reference

### Patient Web (`apps/patient-web/.env.local`)
```env
NEXT_PUBLIC_PATIENT_API_URL=http://localhost:3001
NEXT_PUBLIC_WS_URL=ws://localhost:3006
NEXT_PUBLIC_MAP_PROVIDER=google
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_key_here
```

### Hospital Web (`apps/hospital-web/.env.local`)
```env
NEXT_PUBLIC_HOSPITAL_API_URL=http://localhost:3002
NEXT_PUBLIC_WS_URL=ws://localhost:3006
NEXT_PUBLIC_MAP_PROVIDER=google
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_key_here
```

### Fleet Web (`apps/fleet-web/.env.local`)
```env
NEXT_PUBLIC_FLEET_API_URL=http://localhost:3003
NEXT_PUBLIC_WS_URL=ws://localhost:3006
```

### Driver PWA (`apps/driver-pwa/.env.local`)
```env
NEXT_PUBLIC_DRIVER_API_URL=http://localhost:3004
NEXT_PUBLIC_WS_URL=ws://localhost:3006
NEXT_PUBLIC_MAP_PROVIDER=google
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_key_here

# Firebase for push notifications
NEXT_PUBLIC_FIREBASE_API_KEY=your_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### Admin Web (`apps/admin-web/.env.local`)
```env
NEXT_PUBLIC_ADMIN_API_URL=http://localhost:3005
NEXT_PUBLIC_WS_URL=ws://localhost:3006
```

## Ports

- Landing: http://localhost:3000
- Patient: http://localhost:3001
- Hospital: http://localhost:3002
- Fleet: http://localhost:3003
- Driver: http://localhost:3004
- Admin: http://localhost:3005

## Troubleshooting

### Build Errors
- Make sure all workspace dependencies are installed: `pnpm install`
- Clear `.next` folders: `pnpm clean`
- Rebuild: `pnpm build`

### Type Errors
- Run type check: `pnpm type-check`
- Make sure TypeScript version matches across packages

### Socket Connection Issues
- Verify `NEXT_PUBLIC_WS_URL` is correct
- Check WebSocket server is running
- Verify CORS settings on WebSocket server

### Map Not Loading
- Add `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` to `.env.local`
- Or use Mapbox: set `NEXT_PUBLIC_MAP_PROVIDER=mapbox` and add `NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN`

## Next Steps

1. Integrate map provider (Google Maps or Mapbox)
2. Set up Firebase for push notifications
3. Configure authentication endpoints
4. Connect to backend APIs
5. Test real-time socket connections

