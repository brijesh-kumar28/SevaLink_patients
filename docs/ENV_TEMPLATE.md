# Environment Variables Template

Copy these templates to create `.env.local` files in each app directory.

## Patient Web (`apps/patient-web/.env.local`)

```env
# Patient API Endpoint
NEXT_PUBLIC_PATIENT_API_URL=http://localhost:3001

# WebSocket Server
NEXT_PUBLIC_WS_URL=ws://localhost:3006

# Map Provider (optional)
NEXT_PUBLIC_MAP_PROVIDER=google
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here

# Firebase (optional - for push notifications)
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

## Hospital Web (`apps/hospital-web/.env.local`)

```env
# Hospital API Endpoint
NEXT_PUBLIC_HOSPITAL_API_URL=http://localhost:3002

# WebSocket Server
NEXT_PUBLIC_WS_URL=ws://localhost:3006

# Map Provider (optional)
NEXT_PUBLIC_MAP_PROVIDER=google
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
```

## Fleet Web (`apps/fleet-web/.env.local`)

```env
# Fleet API Endpoint
NEXT_PUBLIC_FLEET_API_URL=http://localhost:3003

# WebSocket Server
NEXT_PUBLIC_WS_URL=ws://localhost:3006
```

## Driver PWA (`apps/driver-pwa/.env.local`)

```env
# Driver API Endpoint
NEXT_PUBLIC_DRIVER_API_URL=http://localhost:3004

# WebSocket Server
NEXT_PUBLIC_WS_URL=ws://localhost:3006

# Map Provider (required for navigation)
NEXT_PUBLIC_MAP_PROVIDER=google
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here

# Firebase (required for push notifications)
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

## Admin Web (`apps/admin-web/.env.local`)

```env
# Admin API Endpoint
NEXT_PUBLIC_ADMIN_API_URL=http://localhost:3005

# WebSocket Server
NEXT_PUBLIC_WS_URL=ws://localhost:3006
```

## Quick Copy-Paste Setup

Run this to create all files at once:

**Windows PowerShell:**
```powershell
@"
NEXT_PUBLIC_PATIENT_API_URL=http://localhost:3001
NEXT_PUBLIC_WS_URL=ws://localhost:3006
"@ | Out-File -FilePath "apps\patient-web\.env.local" -Encoding utf8

@"
NEXT_PUBLIC_HOSPITAL_API_URL=http://localhost:3002
NEXT_PUBLIC_WS_URL=ws://localhost:3006
"@ | Out-File -FilePath "apps\hospital-web\.env.local" -Encoding utf8

@"
NEXT_PUBLIC_FLEET_API_URL=http://localhost:3003
NEXT_PUBLIC_WS_URL=ws://localhost:3006
"@ | Out-File -FilePath "apps\fleet-web\.env.local" -Encoding utf8

@"
NEXT_PUBLIC_DRIVER_API_URL=http://localhost:3004
NEXT_PUBLIC_WS_URL=ws://localhost:3006
"@ | Out-File -FilePath "apps\driver-pwa\.env.local" -Encoding utf8

@"
NEXT_PUBLIC_ADMIN_API_URL=http://localhost:3005
NEXT_PUBLIC_WS_URL=ws://localhost:3006
"@ | Out-File -FilePath "apps\admin-web\.env.local" -Encoding utf8
```

**Linux/Mac:**
```bash
cat > apps/patient-web/.env.local << EOF
NEXT_PUBLIC_PATIENT_API_URL=http://localhost:3001
NEXT_PUBLIC_WS_URL=ws://localhost:3006
EOF

cat > apps/hospital-web/.env.local << EOF
NEXT_PUBLIC_HOSPITAL_API_URL=http://localhost:3002
NEXT_PUBLIC_WS_URL=ws://localhost:3006
EOF

cat > apps/fleet-web/.env.local << EOF
NEXT_PUBLIC_FLEET_API_URL=http://localhost:3003
NEXT_PUBLIC_WS_URL=ws://localhost:3006
EOF

cat > apps/driver-pwa/.env.local << EOF
NEXT_PUBLIC_DRIVER_API_URL=http://localhost:3004
NEXT_PUBLIC_WS_URL=ws://localhost:3006
EOF

cat > apps/admin-web/.env.local << EOF
NEXT_PUBLIC_ADMIN_API_URL=http://localhost:3005
NEXT_PUBLIC_WS_URL=ws://localhost:3006
EOF
```

## Notes

- All environment variables must start with `NEXT_PUBLIC_` to be accessible in the browser
- `.env.local` files are gitignored and won't be committed
- Restart dev server after changing environment variables
- Use `ws://` for local development, `wss://` for production (secure WebSocket)

