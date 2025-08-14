# Gym Buddy - Fitness Partner Matching Platform

## Overview

Gym Buddy is a full-stack web application that helps users find workout partners, get diet suggestions, view sponsor offers, and chat with matched partners in real-time. The platform features a modern, dark-themed UI with a focus on fitness community building and social interaction.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React with TypeScript**: Modern React application using functional components and hooks
- **Wouter**: Lightweight client-side routing for single-page application navigation
- **Vite**: Fast development server and build tool with hot module replacement
- **Styling**: Tailwind CSS with custom CSS variables for dark theme design
- **UI Components**: Comprehensive component library using Radix UI primitives with shadcn/ui styling
- **State Management**: React Query (TanStack Query) for server state management and caching
- **Form Handling**: React Hook Form with Zod validation resolvers

### Backend Architecture
- **Express.js**: RESTful API server with TypeScript support
- **Node.js**: Runtime environment with ES modules
- **WebSocket**: Real-time chat functionality using WebSocket connections
- **Session Management**: Express sessions with PostgreSQL storage for user authentication
- **Authentication**: Replit Auth integration with OpenID Connect (OIDC)
- **API Design**: RESTful endpoints for matches, messages, meals, and sponsors

### Database Design
- **PostgreSQL**: Primary database with Neon serverless hosting
- **Drizzle ORM**: Type-safe database queries and schema management
- **Schema Structure**:
  - Users table with profile information (name, bio, fitness goals, location)
  - Matches table for partner connections with status tracking
  - Messages table for real-time chat conversations
  - Meals table for diet suggestions with categories
  - User-meals junction table for saved meal preferences
  - Sponsors table for promotional offers
  - Sessions table for authentication state

### Key Features Architecture
- **Partner Matching**: Swipe-style interface for discovering potential workout partners
- **Real-time Chat**: WebSocket-based messaging system between matched users
- **Diet Management**: Categorized meal suggestions with user favorites
- **Sponsor Integration**: Dynamic sponsor offers display with interaction tracking

### Authentication & Authorization
- **Replit Auth**: Integrated authentication using OpenID Connect
- **Session-based**: Secure session management with PostgreSQL storage
- **Protected Routes**: Client-side route protection with authentication checks
- **User Context**: Centralized authentication state management

### Development & Build
- **TypeScript**: Full type safety across frontend and backend
- **Shared Schema**: Common TypeScript definitions between client and server
- **Development Setup**: Integrated development environment with Vite dev server
- **Build Process**: Separate client and server builds with esbuild for production

## External Dependencies

### Core Technologies
- **Neon Database**: Serverless PostgreSQL hosting with WebSocket support
- **Replit Auth**: Authentication service using OpenID Connect protocol
- **Radix UI**: Accessible component primitives for UI development
- **TanStack Query**: Server state management and data fetching library

### Development Tools
- **Vite**: Frontend build tool and development server
- **Drizzle Kit**: Database migration and schema management
- **esbuild**: Fast JavaScript bundler for server builds
- **Tailwind CSS**: Utility-first CSS framework

### Runtime Libraries
- **WebSocket (ws)**: Real-time communication for chat functionality
- **bcryptjs**: Password hashing and security utilities
- **Express Session**: Session management middleware
- **connect-pg-simple**: PostgreSQL session store integration

### UI & Styling
- **Tailwind CSS**: Responsive design with custom dark theme
- **Class Variance Authority**: Type-safe component variant management
- **Lucide Icons**: Modern icon library for user interface elements
- **Inter Font**: Primary typography choice for clean, modern appearance