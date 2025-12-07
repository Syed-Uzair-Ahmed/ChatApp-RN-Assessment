# ChatApp

A simple chat application for assessment.

## What's Inside

Basic chat app where you can:
- See a list of contacts
- View messages from each contact
- Send messages (they show up right away)
- Check out user profiles
- Block/unblock users if needed
- View app settings

## Built

I organized the code into folders by feature. Each feature has three parts:

**Example: Chats feature**
- `ChatsScreen.js` - What you see (the UI)
- `ChatsController.js` - The logic (how it works)
- `ChatsServices.js` - Talking to the API

Structure looks like this:
```
src/
  screens/
    chats/          (list of conversations)
    chat/           (individual chat messages)
    profile/        (user profile page)
    settings/       (app settings)
  navigation/       (how you move between screens)
  store/            (keeps track of blocked users)
  api/              (handles API requests)
```

This makes it easy to find stuff and change things without breaking other parts.

## Tech Stack

- React Native CLI
- Zustand
- React Query for caching API data
- React Navigation for moving between screens
- Axios for API calls
- React Native Vector Icons for the icons

## Setup

You'll need Node.js and React Native set up on your machine.

# Install packages
npm install

# For iOS (Mac only)
cd ios && pod install && cd ..

# Run on Android
npx react-native run-android

# Run on iOS
npx react-native run-ios


## API

Using https://responserift.dev/ for the backend:
- `/api/users` - gets the contacts list
- `/api/users/:id` - gets one user's info
- `/api/posts?userId=:id` - gets messages for a user
- `/api/posts` - sends a new message

## Cool Things I Added

**Infinite Scroll**: The contacts list loads more people as you scroll down. It fetches 10 at a time so it's not slow.

**Optimistic Updates**: When you send a message, it shows up immediately. If the API call fails, it removes it.

**Caching**: React Query caches API responses so you don't have to wait every time you open a chat. It's pretty smart about when to refresh.

**Block/Unblock**: This uses Zustand to remember which users you blocked. It works across all screens.

## Building APK

To build the Android APK:

cd android
./gradlew assembleRelease


The APK will be at: `android/app/build/outputs/apk/release/app-release.apk`

## Notes

I kept things simple on purpose. No fancy animations or complex features - just the basics working well. The code is easy to read and each part does one thing.

I used some AI tools to help with debugging and to check my React Query setup.

## What I Learned

- React Query is really good for managing server data
- Zustand is way simpler than Redux for basic global state
- Separating screens into Screen/Controller/Service makes the code cleaner
- Optimistic updates make apps feel way more responsive

7 December 2025
