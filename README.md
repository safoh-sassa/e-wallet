# E-Wallet  - React Native Expo App


📦 [Download Android APK](https://github.com/safoh-sassa/e-wallet/releases/download/v1/e-wallet-V1.apk)


## Features

- The app lets users create, and manage loyalty and ID cards. 
- Users can create and name a card, search online and select a logo, then capture or upload two card photos. 
- The app includes a searchable cards list. 
- Card details shows photo related to a card. 
- When user clicks on a photo it opens in full-screen. 
- All data stored locally using SQLite database with Drizzle ORM
- Import/export Cards in JSON format. 
- Responsive Design for mobile and tablet.

## Tech Stack

- **React Native** with **Expo**
- **TypeScript** for type safety
- **React Native Paper** for Material Design UI components
- **Emotion/styled** for styled components
- **expo-image-picker** for camera and photo selection functionality
- **expo-sqlite** for local database storage
- **expo-file-system** for photo storage and file operations
- **Drizzle ORM** for database operations and migrations
- **expo-document-picker** for file import/export
- **expo-sharing** for sharing functionality
- **expo-font** for custom fonts (Poppins)
- **Logo Search Integration** with logo downloading 

### Installation

1. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm start        # For Expo development server
npm run android  # For Android emulator
npm run ios      # For iOS simulator (macOS only)
```

### Local Storage Location

Photos and data are stored locally on your device:

- **Android**: App's private directory
- **iOS**: App's Documents directory

### Backup and Recovery

- Export data as JSON files containing all cards, photos (base64 encoded), and logos
- Import exported files to restore or add data to existing collection
- Automatic files cleanup when a card is deleted


## Building for Production

```bash
# Build for development
npx expo export

# Build for app stores using EAS Build
npx eas build --platform android
npx eas build --platform ios

# Submit to app stores
npx eas submit --platform android
npx eas submit --platform ios
```
