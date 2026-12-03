# PulseSync — cross-platform wellness app starter

This is the first runnable React Native + Expo implementation of PulseSync.

## Run locally
1. Install Node.js (LTS).
2. In this folder run `npm install`.
3. Run `npx expo start`.
4. Scan the QR code with Expo Go, or use an Android/iOS simulator.

## Included in this starter
- Midnight OLED (pure black) and pure white themes with flat glass / colour-tint cards, no gradients
- Animated sign-in / sign-up screen (demo only) and a separate Account page
- Home wellness dashboard and metric cards
- Hydration check-in interaction
- Fitness overview, weekly activity visualization and demo step counter
- Nutrition dashboard, meal examples and preference selector
- Sleep duration selector
- Period logging demo
- Daily alarm, reminder and music-sync preference toggles
- Pulse AI chat interface with a safe demo response
- Bottom navigation and responsive mobile layout

## Important implementation status
This is a front-end prototype with sample/demo data. It is not yet a production health app.
The following require further implementation and platform configuration:
- Secure authentication, database, encrypted health-data storage, consent and account deletion
- Real AI provider integration and server-side API key protection
- Health Connect (Android) and HealthKit (iOS) integrations and permissions
- Background notifications, exact alarms, calendar/sleep integrations and music-provider OAuth
- Real nutrition database, barcode scanning and workout media
- Period-cycle calculations, privacy review and user-controlled data export/deletion
- Automated tests, accessibility audit, store assets and release signing

Never treat sample charts or generated AI text as medical diagnosis. Use qualified clinical review for medical features.
