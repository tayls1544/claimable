# Claimable - UK Settlements Finder Mobile App

A React Native + Expo mobile application helping UK users discover and claim unclaimed money from settlements, compensation schemes, and refunds they're eligible for.

## Project Overview

**Phase 1 (Current - MVP - UI Only):** Building the mobile UI structure with all screens and navigation flows. Using mock data to demonstrate the complete user journey without backend integration yet.

## Tech Stack

- **Framework:** React Native + Expo
- **Language:** TypeScript
- **Navigation:** React Navigation (Bottom Tabs + Stack Navigators)
- **Styling:** React Native StyleSheet (mobile-optimized)
- **Forms:** react-hook-form + zod (ready for integration)
- **Utilities:** date-fns for date formatting
- **Icons:** @expo/vector-icons

## Project Structure

```
claimable/
├── App.tsx                 # Root app component with navigation setup
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── common/        # Button, Card, Input, Header, Badge
│   │   ├── settlement/    # Settlement-specific components
│   │   ├── eligibility/   # Eligibility checker components
│   │   ├── claim/         # Claim-related components
│   │   └── wallet/        # Wallet/tracker components
│   ├── screens/           # Full-screen app sections
│   │   ├── home/          # Settlement listing
│   │   ├── settlement/    # Settlement details
│   │   ├── eligibility/   # Multi-step eligibility checker
│   │   ├── claim/         # Claim letter & submission
│   │   ├── wallet/        # Claims tracker
│   │   └── profile/       # User profile & settings
│   ├── navigation/        # Navigation configuration
│   ├── data/              # Mock data (settlements, questions, claims)
│   ├── types/             # TypeScript interfaces
│   ├── utils/             # Formatters, validators, generators
│   ├── constants/         # Colors, spacing, typography
│   └── hooks/             # Custom React hooks
├── assets/                # Images, icons, fonts
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── babel.config.js
```

## Getting Started

### Installation

```bash
# Install dependencies
npm install --legacy-peer-deps

# For iOS (requires Xcode)
npm run ios

# For Android (requires Android Studio)
npm run android

# For web (experimental)
npm run web

# Development mode
npm start
```

## Key Features (Phase 1)

### 1. **Settlement Discovery**
- Browse 5 major UK settlements (PPI, flight compensation, energy refunds, mis-sold mortgages, consumer class actions)
- View estimated payout ranges
- See difficulty level, success rate, and processing time

### 2. **Eligibility Checker**
- Dynamic multi-step form based on settlement type
- Question types: yes/no, single choice, multiple choice, date, text, currency
- Progress indicator throughout the flow
- Dependency-based questions (showing/hiding questions based on answers)

### 3. **Eligibility Results**
- Clear eligibility status (eligible/not eligible)
- Estimated payout amount
- Confidence score

### 4. **Claim Generation**
- Professional claim letter template
- Auto-populated with user details (when available)
- Category-specific letter generation

### 5. **Claims Wallet**
- Track all submitted claims
- View claim status (draft, submitted, under review, approved, paid)
- Timeline view of claim progress
- Click through to claim details

### 6. **User Profile**
- Store personal information
- Edit profile details
- Settings for notifications, security, and app preferences

## Navigation Flow

```
Main Tabs:
├── Home (Settlements)
│   ├── Settlement List
│   ├── Settlement Detail
│   ├── Eligibility Checker
│   ├── Question Flow (multi-step)
│   ├── Eligibility Result
│   ├── Claim Letter
│   ├── Claim Review
│   └── Claim Submit
├── Wallet
│   ├── Wallet (Claims List)
│   └── Claim Detail
└── Profile
    ├── Profile View
    ├── Edit Profile
    └── Settings
```

## Components Architecture

### Core Components
- **Button** - Primary, secondary, outline, ghost, danger variants
- **Card** - Elevation shadows, pressable support
- **Header** - Back button, title, optional right action
- **Input** - Label, error state, helper text, required indicator
- **Badge** - Success, warning, error, info variants

### Specialized Components
- **SettlementCard** - Large card for home screen
- **QuestionCard** - Individual question container
- **ClaimStatusCard** - Claim in wallet
- **PayoutEstimate** - Large payout display

## Mock Data

### Settlements
5 active UK settlements with real details:
- Estimated payout ranges
- Difficulty levels
- Processing times
- Success rates
- Associated eligibility questions

### Eligibility Questions
40+ dynamic questions across all settlement types with:
- Dependency logic (show/hide based on answers)
- Impact on payout calculations
- Help text and validation rules

### Claims
2 sample claims demonstrating:
- Different claim statuses
- Timeline progression
- Mock eligibility answers
- Estimated payouts

### User Profile
Sample user details for auto-fill:
- Personal information
- Address
- Contact details

## Design Principles

### Trust & Professional
- Calming blue primary color (#0284c7)
- Clean, uncluttered layouts
- Professional typography
- Clear call-to-actions

### Mobile-First
- 44px minimum tap targets (thumb-friendly)
- Single-column layouts
- Large, readable text (16px minimum)
- Optimized scrolling

### User-Friendly
- Clear progress indicators
- Step-by-step flows
- Summary screens
- Confirmation prompts

## Styling

Uses React Native's StyleSheet for:
- Consistent spacing system (4, 8, 12, 16, 20, 24, 32, 40px)
- Color tokens (primary, neutral, success, warning, error)
- Elevation/shadow system
- Typography scales

No CSS frameworks in Phase 1 (NativeWind configured for Phase 2+).

## Type Safety

Full TypeScript implementation with:
- Navigation type definitions
- Component props interfaces
- Data model types
- Utility function signatures

## Next Steps (Phase 2)

- [ ] Integrate Claude API for dynamic claim letter generation
- [ ] Add backend API for real settlement data
- [ ] User authentication
- [ ] Real claims submission via email/API
- [ ] Push notifications for claim updates
- [ ] Document upload/scanning
- [ ] E-signature support
- [ ] Revenue Cat integration for paywall

## Development Notes

### Running the App
```bash
npm start
# Scan QR code with Expo Go app (iOS/Android)
```

### Debugging
- Use React Native debugger
- Console logs visible in Expo CLI
- TypeScript catches type errors at compile time

### Customization

#### Colors
Edit `src/constants/colors.ts` to change theme colors

#### Spacing
Edit `src/constants/spacing.ts` for layout adjustments

#### Add New Settlement
1. Add to `src/data/mockSettlements.ts`
2. Add questions to `src/data/mockQuestions.ts`
3. Update settlement icon in UI

#### Add New Screen
1. Create screen file in `src/screens/`
2. Add to appropriate stack navigator
3. Add type definitions in `src/types/navigation.types.ts`

## File Size & Performance

- Lightweight bundle (Expo handles optimization)
- No external CSS (uses native styles)
- Lazy navigation (screens loaded on-demand)
- Mock data loaded synchronously (no API calls yet)

## Browser Support

Works on:
- iOS 13+
- Android 5+
- Web (experimental)

## License

ISC

## Author

Built with Claude Code
