## Database Schema

# E-Wallet  - React Native Expo App

For managing **wallet cards**.

## Features

- **Add Cards**: Create new cards with custom names and optional logos
- **Logo Search**: Search and download card logos automatically from the web
- **Camera and gallery Integration**: Take uo to 2 photos per card using device camera or select from gallery
- **Card list**: View all cards sorted alphabetically with search functionality
- Card details: View all photos associated with each card with full-screen display and a delete card buttun.
- **Data Export/Import**: Export and import cards data with JSON backup files including photos.
- **Local Storage**: All data stored locally using SQLite database with Drizzle ORM
- **Modern UI**: Material Design components with React Native Paper
- **Responsive Design**: Optimized layouts for both phones and tablets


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
- **Logo Search Integration** with automatic logo downloading and caching
