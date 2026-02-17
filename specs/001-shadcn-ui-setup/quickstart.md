# Quickstart: shadcn/ui Component Library Setup

**Feature**: 001-shadcn-ui-setup | **Date**: 2026-02-17

## Prerequisites

- Node.js installed
- `app/` directory has Next.js 16 + Tailwind CSS v4 already configured
- `jsconfig.json` has `@/*` → `./src/*` path alias

## Setup Steps

### 1. Initialize shadcn/ui

```bash
cd app
npx shadcn@latest init
```

When prompted, select:
- Style: **New York**
- Base color: **Zinc**
- CSS variables: **Yes**

Verify `components.json` was created with `"tsx": false`. If not, edit it manually.

### 2. Add Components

```bash
npx shadcn@latest add button card input
```

If npm throws peer dependency errors:
```bash
npx shadcn@latest add button card input --legacy-peer-deps
```

### 3. Verify Files

```bash
# All component files should be .jsx
ls src/components/ui/
# Expected: button.jsx  card.jsx  input.jsx

# No .tsx files should exist
find . -name "*.tsx" -not -path "./node_modules/*"
# Expected: no output

# Utils file should exist
ls src/lib/utils.js
```

### 4. Test Dev Server

```bash
npm run dev
```

Visit `http://localhost:3000` — should load without errors.

## Using Components

```jsx
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export default function Example() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Example</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Input placeholder="Type here..." />
        <Button>Submit</Button>
        <Button variant="outline">Cancel</Button>
      </CardContent>
    </Card>
  );
}
```

## Adding More Components Later

```bash
cd app
npx shadcn@latest add dialog dropdown-menu table
```

Components are added to `src/components/ui/` as `.jsx` files. See the full list at [ui.shadcn.com/docs/components](https://ui.shadcn.com/docs/components).
