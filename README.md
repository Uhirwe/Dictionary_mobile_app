# Dictionary Mobile Application

**LexiTech Solutions Ltd** — Kigali City, Rwanda

A cross-platform React Native dictionary mobile application built with Expo CLI. Search English word definitions, listen to pronunciations, and manage your search history — all from a modern, accessible mobile interface.

---

## Table of Contents

1. [Problem Statement](#1-problem-statement)
2. [Functional Requirements](#2-functional-requirements)
3. [Non-Functional Requirements](#3-non-functional-requirements)
4. [Application Architecture](#4-application-architecture)
5. [Component Diagram](#5-component-diagram)
6. [Navigation Flow](#6-navigation-flow)
7. [Data Flow Diagram](#7-data-flow-diagram)
8. [API Endpoint Documentation](#8-api-endpoint-documentation)
9. [Validation Rules](#9-validation-rules)
10. [Error Handling Strategy](#10-error-handling-strategy)
11. [Testing Strategy](#11-testing-strategy)
12. [Deployment Strategy](#12-deployment-strategy)
13. [Installation](#installation)
14. [Project Structure](#project-structure)
15. [Testing Checklist](#testing-checklist)

---

## 1. Problem Statement

Users need a fast, reliable, and offline-friendly way to look up English word definitions on mobile devices. Traditional dictionary apps are often bloated, require subscriptions, or lack pronunciation support. LexiTech Solutions Ltd requires a lightweight, cross-platform dictionary application that:

- Provides instant word definitions via a free public API
- Supports audio pronunciation playback
- Persists search history locally for quick re-access
- Delivers a polished, accessible user experience on both Android and iOS

---

## 2. Functional Requirements

| ID | Requirement |
|----|-------------|
| FR-01 | Users can search for English words via a text input and search button |
| FR-02 | The app validates search input before making API requests |
| FR-03 | Word definitions display part of speech, definitions, and examples |
| FR-04 | Users can play audio pronunciation when available |
| FR-05 | Successful searches are stored in local search history |
| FR-06 | Users can view, filter, and clear search history |
| FR-07 | Tapping a history item re-fetches and displays the word |
| FR-08 | Drawer navigation provides access to Search and History screens |
| FR-09 | Loading, error, and empty states are displayed appropriately |
| FR-10 | Users can retry failed API requests |

---

## 3. Non-Functional Requirements

| ID | Requirement |
|----|-------------|
| NFR-01 | Cross-platform support for Android and iOS via Expo |
| NFR-02 | API response time displayed with loading indicators within 15s timeout |
| NFR-03 | Touch targets minimum 44px for accessibility |
| NFR-04 | Readable typography with minimum 14px body text |
| NFR-05 | Clean architecture with separated concerns (services, storage, UI) |
| NFR-06 | Defensive programming prevents crashes from malformed API data |
| NFR-07 | Search history persisted via AsyncStorage across app restarts |
| NFR-08 | Material Design principles with consistent color palette |
| NFR-09 | Maximum 50 items stored in search history |

---

## 4. Application Architecture

The application follows **Clean Architecture** principles with clear separation of layers:

```
┌─────────────────────────────────────────────────────┐
│                   Presentation Layer                   │
│  Screens · Components · Navigation · React Context   │
├─────────────────────────────────────────────────────┤
│                    Domain Layer                      │
│         Validators · Constants · Custom Hooks        │
├─────────────────────────────────────────────────────┤
│                     Data Layer                       │
│           API Service · AsyncStorage · Expo AV       │
└─────────────────────────────────────────────────────┘
```

### Layer Responsibilities

| Layer | Responsibility |
|-------|----------------|
| **Presentation** | UI rendering, user interactions, navigation |
| **Context** | Global state: history, current word, loading, errors |
| **Services** | External API communication via Axios |
| **Storage** | Local persistence via AsyncStorage |
| **Utils** | Validation, constants, shared configuration |

---

## 5. Component Diagram

```
App.js
├── SafeAreaProvider
├── PaperProvider (React Native Paper)
├── HistoryProvider (Context API)
│   └── NavigationContainer
│       └── RootNavigator (Stack)
│           ├── DrawerNavigator (Drawer)
│           │   ├── SearchScreen
│           │   │   ├── SearchBar
│           │   │   ├── LoadingIndicator
│           │   │   ├── ErrorMessage
│           │   │   └── WordCard (recent searches)
│           │   └── HistoryScreen
│           │       ├── Searchbar (filter)
│           │       ├── WordCard (history list)
│           │       ├── LoadingIndicator
│           │       └── ErrorMessage
│           └── WordDetailsScreen
│               ├── PronunciationButton
│               │   └── useAudioPlayer (Expo AV)
│               └── DefinitionItem (per definition)
```

---

## 6. Navigation Flow

```
                    ┌──────────────────┐
                    │   App Launch     │
                    └────────┬─────────┘
                             │
                    ┌────────▼─────────┐
                    │  Drawer Navigator │
                    └────────┬─────────┘
              ┌──────────────┼──────────────┐
              │                             │
     ┌────────▼────────┐           ┌────────▼────────┐
     │  Search Screen  │           │ History Screen  │
     └────────┬────────┘           └────────┬────────┘
              │                             │
              │  Search / History Tap       │
              └──────────────┬──────────────┘
                             │
                    ┌────────▼─────────┐
                    │ Word Details     │
                    │ Screen (Stack)   │
                    └──────────────────┘
```

**Drawer Items:**
1. Search Dictionary → `SearchScreen`
2. Search History → `HistoryScreen`

**Stack Navigation:**
- `WordDetailsScreen` is pushed on top of the drawer when a word is successfully fetched.

---

## 7. Data Flow Diagram

```
┌──────────┐    Input     ┌────────────┐   Validate   ┌─────────────┐
│   User   │─────────────►│SearchScreen│─────────────►│ validators  │
└──────────┘              └─────┬──────┘              └──────┬──────┘
                                │                            │
                                │                     Valid / Invalid
                                │                            │
                         ┌──────▼──────┐              ┌──────▼──────┐
                         │  Context    │◄─────────────│ Show Error  │
                         │ searchWord()│              └─────────────┘
                         └──────┬──────┘
                                │
                    ┌───────────┼───────────┐
                    │                       │
             ┌──────▼──────┐         ┌──────▼──────┐
             │dictionaryApi│         │historyStorage│
             │  (Axios)    │         │(AsyncStorage)│
             └──────┬──────┘         └──────┬──────┘
                    │                       │
             ┌──────▼──────┐         ┌──────▼──────┐
             │ Free Dict   │         │ Local JSON  │
             │    API      │         │   Storage   │
             └─────────────┘         └─────────────┘
                    │
             ┌──────▼──────┐
             │WordDetails  │
             │   Screen    │
             └─────────────┘
```

---

## 8. API Endpoint Documentation

### Base URL

```
https://api.dictionaryapi.dev/api/v2/entries/en
```

### Search Word

| Property | Value |
|----------|-------|
| **Method** | `GET` |
| **URL** | `{BASE_URL}/{word}` |
| **Example** | `https://api.dictionaryapi.dev/api/v2/entries/en/hello` |
| **Timeout** | 15 seconds |
| **Auth** | None required |

### Success Response (200)

Returns an array of entry objects:

```json
[
  {
    "word": "hello",
    "phonetic": "/həˈləʊ/",
    "phonetics": [
      {
        "text": "/həˈləʊ/",
        "audio": "https://api.dictionaryapi.dev/media/pronunciations/en/hello-uk.mp3"
      }
    ],
    "meanings": [
      {
        "partOfSpeech": "noun",
        "definitions": [
          {
            "definition": "A greeting.",
            "example": "She said hello."
          }
        ]
      }
    ]
  }
]
```

### Error Responses

| Status | Meaning | App Message |
|--------|---------|-------------|
| 404 | Word not found | "Word not found. Please try another word." |
| 5xx | Server error | "Something went wrong. Please try again later." |
| Network | No connection | "Check your internet connection and try again." |

---

## 9. Validation Rules

| Rule | Description |
|------|-------------|
| **Empty input** | Search field cannot be empty or whitespace-only |
| **Whitespace** | Leading/trailing spaces trimmed; multiple spaces collapsed |
| **Character set** | Only letters, spaces, hyphens, and apostrophes allowed |
| **Max length** | Maximum 100 characters |
| **Case** | Words sent to API in lowercase; displayed with original casing from API |

---

## 10. Error Handling Strategy

| Scenario | Detection | User Message | Recovery |
|----------|-----------|--------------|----------|
| Empty search | Client validation | "Please enter a word." | Enter a word |
| Word not found | HTTP 404 | "Word not found. Please try another word." | Retry with different word |
| No internet | Network error | "Check your internet connection and try again." | Retry button |
| API failure | HTTP 5xx / timeout | "Something went wrong. Please try again later." | Retry button |
| Malformed data | Optional chaining | "No data available." | Search again |
| Audio failure | Expo AV catch | Snackbar notification | Dismiss / retry tap |
| Empty history | Array length check | Empty state illustration | Search a word |

**Defensive Programming:**
- Optional chaining (`?.`) on all API response fields
- Fallback empty arrays and strings for missing data
- Try/catch blocks around AsyncStorage and audio operations
- Custom `DictionaryApiError` class for typed error handling

---

## 11. Testing Strategy

### Manual Testing (Expo CLI)

```bash
npm start          # Start Expo dev server
npm run android    # Run on Android emulator/device
npm run ios        # Run on iOS simulator/device (macOS only)
```

### Test Categories

1. **Unit-level**: Validators, API response normalization
2. **Integration**: API service with mock responses
3. **UI/UX**: Screen navigation, loading states, error displays
4. **Persistence**: AsyncStorage read/write/clear operations
5. **Audio**: Pronunciation playback and pause behavior
6. **Platform**: Android and iOS specific behavior

### Recommended Future Testing

- Jest unit tests for `validators.js` and `dictionaryApi.js`
- React Native Testing Library for component rendering
- Detox or Maestro for end-to-end mobile testing

---

## 12. Deployment Strategy

### Development

1. Clone repository
2. Run `npm install`
3. Start with `npx expo start`
4. Scan QR code with Expo Go app

### Staging / Production Build

```bash
# Install EAS CLI
npm install -g eas-cli

# Configure EAS
eas build:configure

# Build for Android
eas build --platform android

# Build for iOS
eas build --platform ios

# Submit to stores
eas submit --platform android
eas submit --platform ios
```

### Environment Considerations

- No API keys required (public dictionary API)
- No backend server needed
- AsyncStorage handles all local data

---

## Installation

### Prerequisites

- Node.js 18+ and npm
- Expo CLI (`npx expo`)
- **Expo Go client version 54.0.8** (SDK 54) on your physical device
- Android Studio / Xcode for emulators (optional)

> **Expo SDK:** This project targets **Expo SDK 54** (`expo ~54.0.0`) to match Expo Go 54.x. If you see an incompatibility error, ensure your Expo Go app is SDK 54 and run `npx expo install --fix` after `npm install`.

### Setup

```bash
# Navigate to project directory
cd Dictionary_Mobile_app

# Install dependencies
npm install

# Install required packages (included in package.json)
npm install axios @react-navigation/native @react-navigation/drawer @react-navigation/native-stack react-native-screens react-native-safe-area-context react-native-gesture-handler react-native-reanimated expo-av @react-native-async-storage/async-storage react-native-paper
```

### Run Commands

```bash
# Start Expo development server
npm start
# or
npx expo start

# Run on Android
npm run android
# or
npx expo start --android

# Run on iOS (macOS only)
npm run ios
# or
npx expo start --ios

# Run on web (optional)
npm run web
```

---

## Project Structure

```
Dictionary_Mobile_app/
├── assets/                    # Expo default assets (icons, splash)
├── src/
│   ├── assets/                # App-specific assets
│   ├── components/
│   │   ├── SearchBar.jsx
│   │   ├── WordCard.jsx
│   │   ├── DefinitionItem.jsx
│   │   ├── LoadingIndicator.jsx
│   │   ├── ErrorMessage.jsx
│   │   └── PronunciationButton.jsx
│   ├── screens/
│   │   ├── SearchScreen.jsx
│   │   ├── WordDetailsScreen.jsx
│   │   └── HistoryScreen.jsx
│   ├── navigation/
│   │   └── DrawerNavigator.jsx
│   ├── services/
│   │   └── dictionaryApi.js
│   ├── hooks/
│   │   └── useAudioPlayer.js
│   ├── context/
│   │   └── HistoryContext.jsx
│   ├── storage/
│   │   └── historyStorage.js
│   ├── utils/
│   │   ├── validators.js
│   │   └── constants.js
│   └── App.js
├── index.js
├── app.json
├── babel.config.js
├── package.json
└── README.md
```

---

## Testing Checklist

### 1. Search Functionality
- [ ] Search for a valid word (e.g., "hello") returns results
- [ ] Search button is disabled while loading
- [ ] Loading indicator appears during search
- [ ] Navigation to Word Details on success
- [ ] Recent searches section updates after successful search

### 2. API Integration
- [ ] Valid word returns parsed definitions
- [ ] 404 word shows "Word not found" message
- [ ] Network disconnect shows internet error
- [ ] API timeout handled gracefully

### 3. Navigation
- [ ] Drawer opens and closes correctly
- [ ] "Search Dictionary" navigates to Search screen
- [ ] "Search History" navigates to History screen
- [ ] Back button returns from Word Details to previous screen
- [ ] Stack navigation to Word Details works from both screens

### 4. Audio Playback
- [ ] Speaker icon visible when audio URL exists
- [ ] Speaker icon hidden when no audio available
- [ ] Tapping speaker plays pronunciation
- [ ] Playing new audio stops previous audio
- [ ] Audio error shows snackbar message

### 5. History Storage
- [ ] Successful searches saved to history
- [ ] Duplicates prevented (most recent moved to top)
- [ ] History persists after app restart
- [ ] Clear history shows confirmation dialog
- [ ] Clear history removes all items
- [ ] Filter search works on history screen

### 6. Error Handling
- [ ] Empty search shows validation message
- [ ] Word not found shows correct message
- [ ] No internet shows connection message
- [ ] API failure shows generic error message
- [ ] Retry button re-attempts last search
- [ ] Malformed API data does not crash app

### 7. Input Validation
- [ ] Empty input blocked with message
- [ ] Whitespace trimmed automatically
- [ ] Invalid characters rejected
- [ ] Long input (>100 chars) rejected

### 8. Android Testing
- [ ] App launches without errors
- [ ] Drawer gesture works
- [ ] Keyboard behavior correct on search
- [ ] Audio plays on Android device
- [ ] Back button navigation works

### 9. iOS Testing
- [ ] App launches without errors
- [ ] Safe area insets respected
- [ ] Drawer swipe gesture works
- [ ] Audio plays in silent mode (iOS)
- [ ] Keyboard dismiss behavior correct

---

## Technology Stack

| Category | Technology |
|----------|------------|
| Framework | React Native + Expo CLI |
| Navigation | React Navigation (Drawer + Stack) |
| HTTP Client | Axios |
| UI Library | React Native Paper |
| Audio | Expo AV |
| Storage | AsyncStorage |
| State Management | React Context API |

---

## License

© 2026 LexiTech Solutions Ltd. All rights reserved.
