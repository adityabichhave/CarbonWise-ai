# CarbonWise API Documentation

This document outlines the API structure designed for the CarbonWise application.

## Authentication

### `POST /api/auth/[...nextauth]`
Handles authentication strategies (Credentials, OAuth).
- **Body**: Depends on the strategy (e.g., `email`, `password`).
- **Response**: JWT session token.
- **Security**: Handled natively by NextAuth.js (CSRF protection, secure cookies).

## Core Data Models (Prisma)

### `User`
- `id`: String (CUID)
- `email`: String (Unique)
- `sustainabilityScore`: Int

### `Footprint`
Stores carbon calculations.
- `userId`: Relation to User
- `transport`: Float (kg CO2)
- `electricity`: Float (kg CO2)
- `total`: Float (kg CO2)

### `HabitLog`
Tracks daily eco-actions.
- `userId`: Relation to User
- `habitId`: String
- `carbonSaved`: Float (kg CO2)

## Planned Endpoints (Server Actions)

*Current architecture leans heavily on Next.js 15 Server Actions over traditional REST APIs for type-safe mutations.*

1. `calculateFootprint(data: FootprintInput)`
   - Validated via Zod (`footprintSchema`).
   - Inserts new `Footprint` record.

2. `toggleHabit(habitId: number)`
   - Updates streak and logs carbon saved.

3. `getAIRecommendations(userId: string)`
   - Prompts the Gemini SDK with the user's latest footprint data to return personalized JSON insights.
