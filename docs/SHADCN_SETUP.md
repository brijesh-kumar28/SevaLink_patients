# shadcn/ui Setup Guide

shadcn/ui is properly configured in the `packages/ui` package. All apps can use the shared components.

## ✅ Setup Complete

The following is already configured:
- ✅ `components.json` - shadcn/ui configuration file
- ✅ `tailwind.config.js` - Tailwind with shadcn/ui theme
- ✅ `src/styles/globals.css` - CSS variables for theming
- ✅ `src/lib/utils.ts` - Utility functions (cn helper)
- ✅ All components use local utils (`@/lib/utils`)
- ✅ TypeScript paths configured (`@/*` aliases)

## Adding New Components

To add new shadcn/ui components to the shared UI package:

### Method 1: Using shadcn CLI (Recommended)

```bash
cd packages/ui
npx shadcn-ui@latest add <component-name>
```

Example:
```bash
cd packages/ui
npx shadcn-ui@latest add input
npx shadcn-ui@latest add dialog
npx shadcn-ui@latest add select
```

### Method 2: Manual Installation

1. Visit [shadcn/ui components](https://ui.shadcn.com/docs/components)
2. Click on the component you want
3. Copy the component code
4. Create file in `packages/ui/src/components/<component-name>.tsx`
5. Update imports to use `@/lib/utils` instead of relative paths
6. Export from `packages/ui/src/index.ts`

## Available Components

Currently installed:
- ✅ **Button** - Button component with variants
- ✅ **Card** - Card container component
- ✅ **Badge** - Badge component

### Custom Components
- ✅ **EmergencyStatusChip** - Custom status indicator
- ✅ **MapContainer** - Map placeholder component

## Common Components to Add

Here are commonly used components you might want to add:

### Forms
```bash
npx shadcn-ui@latest add input
npx shadcn-ui@latest add textarea
npx shadcn-ui@latest add select
npx shadcn-ui@latest add checkbox
npx shadcn-ui@latest add radio-group
npx shadcn-ui@latest add switch
npx shadcn-ui@latest add label
npx shadcn-ui@latest add form
```

### Layout
```bash
npx shadcn-ui@latest add separator
npx shadcn-ui@latest add scroll-area
npx shadcn-ui@latest add tabs
npx shadcn-ui@latest add accordion
npx shadcn-ui@latest add sheet
```

### Overlays
```bash
npx shadcn-ui@latest add dialog
npx shadcn-ui@latest add popover
npx shadcn-ui@latest add tooltip
npx shadcn-ui@latest add alert-dialog
npx shadcn-ui@latest add dropdown-menu
npx shadcn-ui@latest add context-menu
```

### Data Display
```bash
npx shadcn-ui@latest add table
npx shadcn-ui@latest add avatar
npx shadcn-ui@latest add progress
npx shadcn-ui@latest add skeleton
```

### Navigation
```bash
npx shadcn-ui@latest add navigation-menu
npx shadcn-ui@latest add menubar
npx shadcn-ui@latest add breadcrumb
```

### Feedback
```bash
npx shadcn-ui@latest add toast
npx shadcn-ui@latest add alert
```

## Using Components in Apps

Import from the shared package:

```tsx
import { Button, Card, Badge, EmergencyStatusChip } from '@sevalink/ui';
```

Example usage:
```tsx
import { Button, Card, CardContent, CardHeader, CardTitle } from '@sevalink/ui';

export default function MyComponent() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Hello</CardTitle>
      </CardHeader>
      <CardContent>
        <Button>Click me</Button>
      </CardContent>
    </Card>
  );
}
```

## Component Structure

All components are in `packages/ui/src/components/` and exported from `packages/ui/src/index.ts`.

When adding new components:
1. Component goes in `src/components/<name>.tsx`
2. Export from `src/index.ts`
3. Use `@/lib/utils` for the `cn` helper
4. Use `@/*` paths for internal imports

## Theming

The theme uses CSS variables defined in `packages/ui/src/styles/globals.css`. 

**Important:** All apps already have these CSS variables in their `globals.css` files, so theming works automatically.

To customize colors, edit the CSS variables in:
- `packages/ui/src/styles/globals.css` (for the UI package)
- Or in each app's `src/app/globals.css` (for app-specific overrides)

## Configuration Files

### `components.json`
This file configures shadcn/ui. Key settings:
- `style: "default"` - Uses default shadcn/ui style
- `rsc: false` - Not using React Server Components
- `tsx: true` - TypeScript
- `aliases` - Path aliases for imports

### `tailwind.config.js`
Tailwind configuration with shadcn/ui theme extensions:
- Color system using CSS variables
- Border radius variables
- Animation utilities
- `tailwindcss-animate` plugin

### `src/lib/utils.ts`
Contains the `cn` utility function for merging Tailwind classes:
```ts
import { cn } from '@sevalink/ui';
// or
import { cn } from '@/lib/utils'; // within UI package
```

## Troubleshooting

### Component not found after adding
1. Make sure component is exported from `src/index.ts`
2. Run `pnpm install` in root
3. Restart dev server

### Styling not working
1. Check that CSS variables are in app's `globals.css`
2. Verify Tailwind is processing the UI package files
3. Check `tailwind.config.js` includes UI package paths

### Import errors
1. Make sure `@sevalink/ui` is in app's dependencies
2. Check TypeScript paths are configured
3. Verify component is exported from `src/index.ts`

## Next Steps

1. Add components as needed using `npx shadcn-ui@latest add`
2. Customize theme colors in CSS variables
3. Create custom components following the same patterns
4. Export all components from `src/index.ts`

For more information, visit [shadcn/ui documentation](https://ui.shadcn.com).
