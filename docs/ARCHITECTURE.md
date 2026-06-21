# CarbonWise AI - System Architecture

## Overview
CarbonWise AI leverages a modern, feature-based React architecture within the Next.js App Router paradigm. It enforces strict separation of concerns to maximize code quality, maintainability, and testing coverage.

## Core Principles
1. **SOLID Design**: 
    - *Single Responsibility*: Components like `CalculatorForm`, `HabitCard`, and `InsightsPanel` do exactly one thing.
    - *Open/Closed*: UI components like `Button` and `Input` accept polymorphism via variants and composition.
    - *Dependency Inversion*: Business logic is decoupled from view layers using custom hooks (`useCalculator`, `useHabits`, `useAuth`).
2. **Feature-Based Structure**: 
    Code is clustered around business domains rather than file types (e.g., `src/features/calculator/`, `src/features/auth/`).
3. **Accessibility (a11y) First**:
    All UI primitives utilize ARIA roles and labels to ensure screen reader compatibility and correct keyboard navigation.
4. **Performance**:
    Components heavily utilize `React.memo`, `useCallback`, and `useMemo` to minimize expensive re-renders on the dashboard.

## Directory Structure
```
src/
├── app/                  # Next.js App Router definitions (Pages & Layouts)
├── components/           # Shared components
│   └── ui/               # Reusable primitive UI elements (Input, Button)
├── features/             # Feature-specific logic and UI
│   ├── ai-coach/         # AI integration features
│   ├── auth/             # Authentication forms and state
│   ├── calculator/       # Footprint calculator logic
│   ├── dashboard/        # Dashboard specific sub-components
│   └── habits/           # Habit tracking domain
├── hooks/                # Global custom hooks
├── lib/                  # Utilities and validations (Zod schemas)
└── types/                # Global TypeScript definitions
```

## Security Posture
- **Validation**: Strict server and client validation utilizing **Zod** (`src/lib/validations/index.ts`).
- **Data Protection**: Uses Prisma ORM to guard against SQL injection.
- **Authentication**: Powered by NextAuth.js ensuring secure credential handling and JWT session state.
