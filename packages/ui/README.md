# @sevalink/ui

Shared UI component library using shadcn/ui.

## Setup

This package contains all shared UI components for the SevaLink frontend monorepo.

## Adding shadcn/ui Components

To add new components from shadcn/ui:

```bash
cd packages/ui
npx shadcn-ui@latest add <component-name>
```

Or manually copy the component code from [shadcn/ui](https://ui.shadcn.com/docs/components).

## Available Components

### shadcn/ui Components
- Button
- Card
- Badge

### Custom Components
- EmergencyStatusChip
- MapContainer

## Usage in Apps

Import components from the package:

```tsx
import { Button, Card, Badge, EmergencyStatusChip } from '@sevalink/ui';
```

## Configuration

- `components.json` - shadcn/ui configuration
- `tailwind.config.js` - Tailwind with shadcn/ui theme
- `src/styles/globals.css` - CSS variables for theming
- `src/lib/utils.ts` - Utility functions (cn helper)

## Theming

All apps should use the same CSS variables defined in `src/styles/globals.css`. The apps already have these variables in their `globals.css` files.

## Structure

```
packages/ui/
├── src/
│   ├── components/     # All UI components
│   ├── lib/           # Utilities
│   └── styles/        # Global styles
├── components.json    # shadcn/ui config
└── tailwind.config.js # Tailwind config
```

