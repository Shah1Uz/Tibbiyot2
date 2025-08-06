# Overview

This is a modern hospital finder web application built as a responsive, multilingual React-based solution. The app helps users locate nearby hospitals in Uzbekistan by providing geolocation-based search, region-specific filtering, and interactive map visualization. Users can choose from three languages (Uzbek, Russian, English) and view hospital information in both list and map formats. The application features a complete hospital database with detailed information including specialties, images, ratings, and contact details.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend is built using **React 18** with **TypeScript** for type safety and modern development practices. The application uses **Wouter** for lightweight client-side routing and **TanStack Query** for efficient data fetching and caching. The UI is constructed with **shadcn/ui components** built on top of **Radix UI primitives**, providing accessible and customizable interface elements.

**State Management**: Context-based state management handles language preferences, theme settings, and geolocation data. Custom hooks encapsulate reusable logic for geolocation, language switching, and theme management.

**Styling**: **Tailwind CSS** provides utility-first styling with CSS variables for theming support, enabling seamless dark/light mode switching. The design system uses a neutral color palette with custom brand colors.

## Backend Architecture
The backend follows a **REST API** pattern using **Express.js** with TypeScript. The server implements middleware for JSON parsing, CORS handling, and request logging. Route handlers are organized in a modular structure with dedicated storage abstraction.

**API Endpoints**:
- `/api/hospitals` - Get all hospitals
- `/api/hospitals/nearby` - Get hospitals by coordinates with optional limit
- `/api/hospitals/region/:region` - Get hospitals by Uzbekistan region
- `/api/hospitals/:id` - Get specific hospital details

**Data Storage**: Currently uses in-memory storage with a structured interface (`IStorage`) that allows for easy migration to persistent databases. Hospital data is loaded from JSON files during application startup.

## Database Schema
The application uses **Drizzle ORM** with **PostgreSQL** support, though currently operates with mock data. The schema defines:

**Hospitals Table**:
- Basic info (id, name, address, coordinates)
- Regional categorization aligned with Uzbekistan's 14 regions
- Contact information and operational status
- Medical specialties and emergency capabilities
- Image galleries and ratings
- Comprehensive location data for mapping

**Users Table**: Prepared for future authentication features with username/password fields.

## Key Features & Design Patterns

**Internationalization**: Comprehensive translation system supporting Uzbek, Russian, and English with persistent language preferences and region-specific content.

**Geolocation Integration**: Browser-based GPS access for automatic nearby hospital detection with fallback to manual region selection covering all 14 regions of Uzbekistan.

**Responsive Design**: Mobile-first approach with adaptive layouts for different screen sizes and touch-friendly interface elements.

**View Modes**: Toggle between list view (detailed cards) and map view (interactive visualization) with consistent data presentation.

**Error Handling**: Graceful error handling for location access denial, network failures, and data loading issues with user-friendly messaging.

# External Dependencies

**Frontend Libraries**:
- **React Query**: Server state management and caching
- **Wouter**: Lightweight routing solution
- **Radix UI**: Accessible component primitives
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Modern icon library

**Backend Dependencies**:
- **Express.js**: Web framework for Node.js
- **Drizzle ORM**: Type-safe database toolkit
- **Zod**: Schema validation library
- **CORS**: Cross-origin resource sharing middleware

**Database & Services**:
- **PostgreSQL**: Primary database (configured via Drizzle)
- **Neon Database**: Serverless PostgreSQL provider
- **Browser Geolocation API**: For user location detection
- **Google Maps**: External navigation integration
- **Mapbox**: Interactive map visualization (requires API token)

**Development Tools**:
- **Vite**: Build tool and development server
- **TypeScript**: Type safety across the application
- **ESBuild**: Fast JavaScript bundling
- **PostCSS**: CSS processing and optimization

The application is designed for deployment on platforms supporting Node.js with environment variables for database connections and API keys. The modular architecture allows for easy scaling and feature additions.