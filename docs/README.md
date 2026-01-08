# SevaLink Frontend

Multi-role emergency healthcare platform frontend monorepo.

## Structure

- `apps/` - Next.js applications for each role
- `packages/` - Shared packages (UI, API, auth, sockets, etc.)

## Prerequisites

- Node.js >= 18.0.0
- pnpm >= 8.0.0

## Getting Started

**Quick Start (3 steps):**
1. Install: `pnpm install`
2. Setup env: `node scripts/setup-env.js` (then fill in values)
3. Run: `pnpm dev`

See [QUICKSTART.md](./QUICKSTART.md) for detailed setup instructions.

```bash
# Install dependencies
pnpm install

# Set up environment files (creates .env.local from .env.example)
node scripts/setup-env.js

# Edit .env.local files with your actual values
# See QUICKSTART.md for what to fill in

# Run all apps in development
pnpm dev

# Build all apps
pnpm build

# Run linting
pnpm lint

# Type check all packages
pnpm type-check
```

## Development

Each app runs on a different port:
- `landing-web` - http://localhost:3000
- `patient-web` - http://localhost:3001
- `hospital-web` - http://localhost:3002
- `fleet-web` - http://localhost:3003
- `driver-pwa` - http://localhost:3004
- `admin-web` - http://localhost:3005

To run a specific app:
```bash
cd apps/patient-web
pnpm dev
```

## Environment Variables

Create `.env.local` files in each app directory or set environment variables:

```env
NEXT_PUBLIC_PATIENT_API_URL=http://localhost:3001
NEXT_PUBLIC_HOSPITAL_API_URL=http://localhost:3002
NEXT_PUBLIC_FLEET_API_URL=http://localhost:3003
NEXT_PUBLIC_DRIVER_API_URL=http://localhost:3004
NEXT_PUBLIC_ADMIN_API_URL=http://localhost:3005
NEXT_PUBLIC_WS_URL=ws://localhost:3006
```

## Apps

### landing-web
Public marketing page with role selection. Entry point for the platform.
- **Port**: 3000
- **Domain**: www.sevalink.com

### patient-web
Patient emergency booking, tracking, payment, and reviews.
- **Port**: 3001
- **Domain**: patient.sevalink.com
- **Features**: Emergency booking, live tracking, payment processing, review submission

### hospital-web
Hospital emergency intake, ambulance management, and live monitoring.
- **Port**: 3002
- **Domain**: hospital.sevalink.com
- **Features**: Emergency dashboard, ambulance tracking, driver status, billing

### fleet-web
Fleet-level operations and dispatch management.
- **Port**: 3003
- **Domain**: fleet.sevalink.com
- **Features**: Active emergencies, fleet availability, dispatch offers, earnings

### driver-pwa
Driver dispatch handling and navigation (PWA optimized for mobile).
- **Port**: 3004
- **Domain**: driver.sevalink.com
- **Features**: Real-time dispatch offers, trip management, location tracking

### admin-web
Platform governance, analytics, and configuration.
- **Port**: 3005
- **Domain**: admin.sevalink.com
- **Features**: All emergencies view, dispatch logs, SLA monitoring, analytics

## Packages

### @sevalink/ui
Shared shadcn/ui-based component library.
- Button, Card, Badge, MapContainer, EmergencyStatusChip
- No business logic, pure UI components

### @sevalink/api-client
Typed API wrappers for all backend services.
- HTTP client with auth handling
- Domain-specific APIs (patient, hospital, fleet, driver, admin)
- Centralized error handling

### @sevalink/socket-client
Socket.IO abstraction for real-time communication.
- Room management (emergency, patient, driver, hospital, admin)
- Event subscription system
- Singleton pattern for connection management

### @sevalink/auth
Authentication utilities and types.
- Token management
- Role checking utilities
- User type definitions

### @sevalink/config
Domain and route configuration.
- API endpoints
- Route definitions
- Socket room and event constants

### @sevalink/map
Map and ETA utilities.
- Distance calculation (Haversine)
- ETA estimation
- Location utilities

### @sevalink/utils
Shared helper functions.
- Class name merging (cn)
- Date formatting
- Currency formatting
- Debounce utilities

## Architecture Principles

1. **One Frontend Monorepo** - All apps in single repository
2. **Multiple Isolated Apps** - Each role has its own Next.js app
3. **Shared Packages** - UI, API, sockets, auth shared across apps
4. **No Business Logic Duplication** - Logic lives in packages
5. **Role Isolation** - Apps are separate, not UI toggles
6. **Landing Page is Entry Gate** - Only role selection, no auth/dashboards

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Package Manager**: pnpm workspaces
- **Build System**: Turborepo
- **Real-time**: Socket.IO client
- **HTTP Client**: Axios

## Production Deployment

Each app should be deployed independently:
1. Build each app: `cd apps/{app-name} && pnpm build`
2. Deploy to respective subdomains
3. Configure environment variables
4. Set up WebSocket server connection

## Notes

- This is a production system, not a demo
- Map integration (Google Maps/Mapbox) needs to be implemented
- Firebase FCM integration needed for push notifications
- Backend APIs must be running and accessible

## Documentation

- **[QUICKSTART.md](./QUICKSTART.md)** - Get running in 3 steps
- **[SETUP.md](./SETUP.md)** - Detailed setup guide  
- **[ENV_TEMPLATE.md](./ENV_TEMPLATE.md)** - Environment variables templates
- **[PROJECT_STATUS.md](./PROJECT_STATUS.md)** - Current project status and checklist
- **[SHADCN_SETUP.md](./SHADCN_SETUP.md)** - shadcn/ui setup and usage guide
