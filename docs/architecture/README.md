# Architecture map
Routing and composition: src/app. Shared layout: src/components/layout. Source-owned Radix/shadcn primitives: src/components/ui. Homepage-specific presentation: src/components/home. Navigation configuration: src/config/navigation.ts. Shared class utilities: src/lib/utils.ts. Semantic tokens/grid: src/app/globals.css.

The application already exists. This environment setup does not implement it or authorize new features. See ../decisions for accepted versus proposed choices. Domain types and feature logic should be colocated when real features require them, without empty scaffolding.
