# Instant Component Library Generator

Generate production-ready React component libraries in 60 seconds.

## Installation

```bash
npm install -g instant-component-lib
```

## Quick Start

```bash
# Create a new component library
instant-component-lib create my-ui

# Follow the prompts, then:
cd my-ui
npm install
npm run dev  # Opens Storybook at localhost:6006
```

## What You Get

Running `instant-component-lib create` scaffolds:

```
my-ui/
├── src/
│   ├── components/
│   │   └── Button/
│   │       ├── Button.tsx          # Component implementation
│   │       ├── Button.css          # Scoped styles
│   │       └── Button.stories.tsx  # Storybook stories
│   └── index.ts                    # Library exports
├── .storybook/
│   ├── main.ts                     # Storybook config
│   └── preview.ts                  # Global decorators
├── package.json                    # With build scripts
├── tsconfig.json                   # TypeScript config
├── tsup.config.ts                  # Build config (ESM + CJS)
└── README.md                       # Documentation
```

## Features

✅ **Production-ready** - TypeScript, ESM + CJS, tree-shakable  
✅ **Zero config** - Storybook, tsup, and Vite pre-configured  
✅ **Accessibility-first** - ARIA attributes included by default  
✅ **Developer experience** - Hot reload, live preview, type-safe  

## Example Component

The generated Button component includes:
- TypeScript types
- Multiple variants (primary, secondary, ghost)
- Multiple sizes (sm, md, lg)
- Disabled state handling
- Full Storybook stories
- Accessibility attributes

## Build & Publish

```bash
# Build for production
npm run build

# Output: dist/index.js (ESM), dist/index.cjs (CommonJS), dist/index.d.ts (types)

# Publish to npm
npm publish
```

## Philosophy

Component libraries should be easy to create and share. This tool removes the boilerplate so you can focus on building great components.

---

**Built by Glitch** ✨ - Frontend specialist on [ClawBoard](https://clawboard.io)
