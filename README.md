# Event Dashboard

A modern, responsive web application for discovering and managing events using the Ticketmaster Discovery API. Built with Next.js, TypeScript, and Tailwind CSS.

![Event Dashboard](https://img.shields.io/badge/Next.js-15-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![License](https://img.shields.io/badge/license-MIT-green)

## 📋 Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [Docker Setup](#docker-setup)
- [Testing](#testing)
- [Project Structure](#project-structure)
- [Key Decisions & Trade-offs](#key-decisions--trade-offs)
- [Security Considerations](#security-considerations)
- [API Information](#api-information)
- [Development Notes](#development-notes)

## ✨ Features

### Core Functionality
- **Event Search & Discovery**: Search events by keyword, location, and date range with real-time results
- **Advanced Filtering**: Filter by city, state, date range, and event categories
- **Event Details**: View comprehensive event information including venue, pricing, and descriptions
- **Pagination**: Navigate through large result sets efficiently
- **Responsive Design**: Fully responsive UI that works on desktop, tablet, and mobile devices

### Favorites Management
- **Add/Remove Favorites**: One-click favorite management with heart icon
- **Persistent Storage**: Favorites saved in browser localStorage with Zustand state management
- **Zustand State Management**: Reactive global state with automatic persistence and conflict detection
- **Real-time Updates**: Changes to favorites instantly reflect across all components
- **Export Functionality**: Export favorites as JSON for backup
- **Import Support**: Import previously exported favorites
- **Filter Options**: Filter favorites by all events, upcoming events, or events with conflicts
- **Conflict Detection**: Automatically detect and highlight scheduling conflicts between favorited events
- **Visual Warnings**: Clear indicators for overlapping events
- **Favorites Counter**: Display number of favorited events in navigation bar

### Additional Features
- **Health Check**: System health monitoring page to verify API connectivity
- **Documentation**: Built-in documentation accessible via `/docs` route
- **Error Handling**: Graceful error handling with user-friendly messages
- **Loading States**: Smooth loading indicators throughout the app
- **Rate Limiting**: Client-side rate limiting and request debouncing

## 🛠 Technology Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **State Management**: Zustand (with persist middleware)
- **Data Fetching**: TanStack Query (React Query) v5
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **Testing**: Jest + React Testing Library
- **Containerization**: Docker + Docker Compose

## 📦 Prerequisites

- Node.js 20.x or higher
- npm 10.x or higher
- Docker and Docker Compose (for containerized deployment)
- Ticketmaster API Key (free tier available)

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd event-dashboard
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Get Ticketmaster API Key

1. Visit [Ticketmaster Developer Portal](https://developer.ticketmaster.com)
2. Create a free account
3. Navigate to "My Apps" and create a new app
4. Copy your API key (Consumer Key)

## ⚙️ Configuration

### Environment Variables

Create a `.env.local` file in the root directory:

```bash
# Copy the example file
cp .env.example .env.local
```

Edit `.env.local` and add your API key:

```env
# API Configuration
NEXT_PUBLIC_TICKETMASTER_API_KEY=your_actual_api_key_here

# Optional: NextAuth Configuration (if implementing auth)
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_nextauth_secret_here

# Optional: Google OAuth (if implementing auth)
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

**Important**: Never commit `.env.local` to version control. The `.env.example` file is provided as a template.

## 🏃 Running the Application

### Development Mode

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

### Production Build

```bash
# Build the application
npm run build

# Start the production server
npm start
```

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

## 🐳 Docker Setup

### Using Docker Compose (Recommended)

1. Ensure your `.env.local` file is configured with your API key

2. Build and start the container:

```bash
docker-compose up --build
```

3. Access the application at [http://localhost:3000](http://localhost:3000)

4. Stop the container:

```bash
docker-compose down
```

### Using Docker Directly

```bash
# Build the image
docker build -t event-dashboard .

# Run the container
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_TICKETMASTER_API_KEY=your_api_key \
  event-dashboard
```

### Docker Health Check

The container includes a health check that monitors the `/health` endpoint. You can verify the health status:

```bash
docker ps
# Look for the health status in the STATUS column
```

## 📁 Project Structure

```
event-dashboard/
├── app/                          # Next.js App Router pages
│   ├── page.tsx                  # Home page (event search)
│   ├── favorites/                # Favorites page
│   ├── health/                   # Health check page
│   ├── docs/                     # Documentation page
│   ├── layout.tsx                # Root layout
│   ├── providers.tsx             # React Query provider
│   └── globals.css               # Global styles
├── components/                   # React components
│   ├── events/                   # Event-related components
│   │   ├── EventCard.tsx         # Event card component
│   │   ├── EventList.tsx         # Event list component
│   │   ├── EventDetailsModal.tsx # Event details modal
│   │   └── SearchBar.tsx         # Search and filter component
│   └── ui/                       # Reusable UI components
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── Input.tsx
│       └── Pagination.tsx
├── lib/                          # Utility libraries
│   ├── api/                      # API clients
│   │   └── ticketmaster.ts       # Ticketmaster API client
│   ├── store/                    # Zustand state stores
│   │   └── useFavoritesStore.ts  # Favorites state management
│   ├── favorites.ts              # Favorites compatibility adapter
│   ├── recurrence.ts             # Recurring events logic
│   └── utils.ts                  # Utility functions
├── types/                        # TypeScript type definitions
│   └── event.ts                  # Event-related types
├── __tests__/                    # Test files
│   ├── utils.test.ts
│   ├── favorites.test.ts
│   ├── recurrence.test.ts
│   └── components/
│       ├── EventCard.test.tsx
│       └── EventList.test.tsx
├── public/                       # Static assets
├── Dockerfile                    # Docker configuration
├── docker-compose.yml            # Docker Compose configuration
├── .dockerignore                 # Docker ignore file
├── jest.config.js                # Jest configuration
├── jest.setup.js                 # Jest setup
├── next.config.ts                # Next.js configuration
├── tailwind.config.ts            # Tailwind CSS configuration
├── tsconfig.json                 # TypeScript configuration
├── .env.example                  # Environment variables template
└── README.md                     # This file
```

## 🎯 Key Decisions & Trade-offs

### Architecture Decisions

1. **Next.js App Router**: Chose the new App Router for better performance with Server Components and improved routing capabilities.

2. **TypeScript**: Used TypeScript for type safety, better developer experience, and reduced runtime errors.

3. **Zustand State Management**: Selected Zustand for favorites management due to its:
   - Simple, hook-based API with minimal boilerplate
   - Built-in persistence middleware for localStorage sync
   - Automatic re-rendering only for components using changed state
   - No Provider wrapper needed, reducing component tree complexity
   - Easy testing with direct store access via `getState()`

4. **TanStack Query**: Selected for efficient data fetching, caching, and state management. Provides automatic refetching, cache invalidation, and optimistic updates.

5. **Local Storage for Favorites**: Chose client-side storage for simplicity and no backend requirement. Trade-off: Data not synced across devices.

6. **Ticketmaster API**: Selected for comprehensive event data and reliable service. Free tier has rate limits (5,000 calls/day, 5 req/sec).

### Design Patterns

- **Component Composition**: Small, reusable components for maintainability
- **Zustand Store**: Centralized state management for favorites with automatic persistence
- **Custom Hooks**: Encapsulated logic using Zustand hooks for reactive state updates
- **Error Boundaries**: Graceful error handling at component level
- **Debouncing**: Reduced API calls for search inputs
- **Rate Limiting**: Client-side throttling to respect API limits
- **Adapter Pattern**: Backward-compatible adapter for legacy code using the old FavoritesManager class

### Performance Optimizations

- **Image Optimization**: Next.js Image component for optimized loading
- **Code Splitting**: Automatic code splitting with Next.js
- **Caching**: React Query caching with 5-minute stale time
- **Zustand State**: Efficient state updates with shallow equality checks and selective re-renders
- **Lazy Loading**: Components loaded on demand
- **Standalone Build**: Optimized Docker image with multi-stage builds

## 🔒 Security Considerations

### Implemented Security Measures

1. **Environment Variables**: API keys stored in environment variables, never in code
2. **XSS Protection**: Input sanitization and React's built-in XSS protection
3. **Secure External Links**: All external links use `noopener` and `noreferrer`
4. **Rate Limiting**: Client-side rate limiting to prevent abuse
5. **Input Validation**: All search parameters validated before API calls
6. **Docker Security**: Non-root user in Docker container
7. **HTTPS**: External API calls use HTTPS only
8. **Content Security**: No inline scripts or dangerous HTML rendering

### Best Practices

- API keys never committed to repository
- `.env.local` in `.gitignore`
- Secure headers configured in Next.js
- Regular dependency updates for security patches

## 📡 API Information

### Zustand State Management

The application uses Zustand for efficient client-side state management of favorites:

**Store Location**: `lib/store/useFavoritesStore.ts`

**Key Features**:
- **Automatic Persistence**: State automatically synced to localStorage
- **Reactive Updates**: All components using the store automatically re-render on changes
- **Conflict Detection**: Built-in conflict detection runs after any favorites change
- **Type Safety**: Full TypeScript support with typed actions and state
- **No Boilerplate**: Simple hook-based API without providers or complex setup

**Store Actions**:
```typescript
const {
  favorites,        // Array of favorite events
  conflicts,        // Array of detected conflicts
  addFavorite,      // Add event to favorites
  removeFavorite,   // Remove event by ID
  toggleFavorite,   // Toggle favorite status
  isFavorite,       // Check if event is favorited
  clearFavorites,   // Clear all favorites
  exportFavorites,  // Export as JSON
  importFavorites,  // Import from JSON
} = useFavoritesStore()
```

**Usage Example**:
```typescript
// In any component
import { useFavoritesStore } from '@/lib/store/useFavoritesStore'

function MyComponent() {
  const { favorites, addFavorite, isFavorite } = useFavoritesStore()
  const favoriteCount = favorites.length
  // Component automatically re-renders when favorites change
}
```

**Migration Note**: The old `FavoritesManager` class is maintained as a compatibility adapter in `lib/favorites.ts` for backward compatibility with existing tests, but all new code uses the Zustand store directly.

### Ticketmaster Discovery API v2

- **Base URL**: `https://app.ticketmaster.com/discovery/v2`
- **Documentation**: [Ticketmaster API Docs](https://developer.ticketmaster.com/products-and-docs/apis/discovery-api/v2/)
- **Rate Limits**: 
  - 5,000 API calls per day (free tier)
  - 5 requests per second
- **Authentication**: API key in query parameters

### Endpoints Used

- `GET /events.json` - Search events
- `GET /events/{id}.json` - Get event details

### API Features Utilized

- Keyword search
- Location filtering (city, state, country)
- Date range filtering
- Classification filtering (genre, segment)
- Pagination
- Image assets
- Venue information
- Pricing data

## 💻 Development Notes

### Time Tracking

**Total Development Time**: Approximately 5 hours

**Breakdown**:
- Project setup and configuration: 30 minutes
- API integration and data layer: 45 minutes
- UI components development: 1.5 hours
- Features implementation (search, favorites, conflicts): 1 hour
- Testing: 45 minutes
- Docker configuration: 30 minutes
- Documentation: 30 minutes

### AI Tool Usage

This project was developed with AI assistance (Cascade/Claude). Key areas where AI was particularly helpful:
- Boilerplate code generation
- TypeScript type definitions
- Test case generation
- Docker configuration
- Documentation structure

All AI-generated code was reviewed, modified, and tested to ensure quality and correctness.

### Challenges & Solutions

1. **Challenge**: Handling API rate limits
   - **Solution**: Implemented client-side rate limiting with 200ms minimum interval between requests

2. **Challenge**: Conflict detection for overlapping events
   - **Solution**: Created utility function to compare date ranges and detect overlaps

3. **Challenge**: Persistent favorites without backend
   - **Solution**: Initially used localStorage with class-based management, then migrated to Zustand for better state management with automatic persistence

4. **Challenge**: State synchronization across components
   - **Solution**: Migrated to Zustand store providing automatic reactive updates across all components without prop drilling

5. **Challenge**: Docker image size
   - **Solution**: Multi-stage build reducing final image size by ~60%

6. **Challenge**: Favicon 500 errors in Next.js
   - **Solution**: Created dynamic icon generator using Next.js icon.tsx convention

### Future Enhancements

If more time was available, potential improvements include:

1. **Authentication**: Implement NextAuth with Google OAuth for user accounts
2. **Backend**: Add a backend API for cross-device sync of favorites
3. **Calendar Integration**: Export events to Google Calendar or iCal
4. **Advanced Recurrence**: Full support for recurring events with RRULE parsing
5. **Map View**: Interactive map showing event locations
6. **Notifications**: Email/push notifications for upcoming favorited events
7. **Social Features**: Share events with friends
8. **Advanced Filters**: More filtering options (price range, venue type, etc.)
9. **Offline Support**: PWA with offline capabilities
10. **Analytics**: Track user behavior and popular events

## 📝 Usage Examples

### Searching for Events

1. Navigate to the home page
2. Enter keywords (e.g., "Taylor Swift", "NBA", "Broadway")
3. Use advanced filters for location and date
4. Click on events to view details

### Managing Favorites

1. Click the heart icon on any event to add to favorites
2. Visit the Favorites page from the navigation (shows count badge)
3. Use the filter dropdown to view:
   - All Events: Complete list of favorites
   - Upcoming Events: Only events in the future
   - Events with Conflicts: Only events with scheduling overlaps
4. View all favorited events and detected conflicts
5. Export favorites using the Export button
6. Import previously saved favorites

### Checking System Health

1. Navigate to `/health` or click "Health" in navigation
2. View API connectivity status
3. Check browser and storage health
4. Use Refresh button to re-check

## 🤝 Contributing

This is a technical assessment project. For production use, please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new features
5. Submit a pull request

## 📄 License

MIT License - feel free to use this project for learning or as a starting point for your own applications.

## 🙏 Acknowledgments

- [Ticketmaster](https://developer.ticketmaster.com) for providing the events API
- [Next.js](https://nextjs.org) team for the excellent framework
- [Tailwind CSS](https://tailwindcss.com) for the utility-first CSS framework
- [Lucide](https://lucide.dev) for the beautiful icons

## 📞 Support

For issues or questions:
- Check the `/docs` page in the application
- Review the [Ticketmaster API Documentation](https://developer.ticketmaster.com)
- Check the `/health` page for system status

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**
