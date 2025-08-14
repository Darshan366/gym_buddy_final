# GymBuddy Setup Guide

## Prerequisites

1. **Node.js** (v18 or higher)
2. **PostgreSQL** database
3. **npm** package manager

## Quick Setup

### 1. Environment Configuration

Create a `.env` file in the root directory with the following variables:

```bash
# Copy the example file
cp env.example .env
```

Then edit `.env` with your actual values:

```env
# Database Configuration
DATABASE_URL=postgresql://username:password@localhost:5432/gymbuddy

# Replit Auth Configuration
REPL_ID=your-repl-id
REPLIT_DOMAINS=localhost:5000,127.0.0.1:5000
SESSION_SECRET=your-super-secret-session-key-change-this-in-production
ISSUER_URL=https://replit.com/oidc

# Development Environment
NODE_ENV=development
PORT=5000
```

### 2. Database Setup

If you don't have PostgreSQL installed, you can:

**Option A: Use Docker**
```bash
docker run --name gymbuddy-postgres -e POSTGRES_PASSWORD=password -e POSTGRES_DB=gymbuddy -p 5432:5432 -d postgres
```

**Option B: Use a cloud service**
- [Neon](https://neon.tech/) (recommended for development)
- [Supabase](https://supabase.com/)
- [Railway](https://railway.app/)

### 3. Run Database Migrations

```bash
npm run db:push
```

### 4. Seed Sample Data (Optional)

```bash
node setup.js
```

### 5. Start the Application

```bash
npm run dev
```

The application will be available at `http://localhost:5000`

## Features

- **User Authentication**: Secure authentication using Replit Auth
- **Partner Matching**: Find workout partners based on preferences
- **Real-time Chat**: WebSocket-based messaging system
- **Diet Recommendations**: Browse and save meal suggestions
- **Sponsor Integration**: View offers from fitness sponsors
- **Responsive Design**: Works on desktop and mobile devices

## Development Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run check` - Type checking
- `npm run db:push` - Push database schema changes

## Troubleshooting

### Database Connection Issues
- Ensure PostgreSQL is running
- Check DATABASE_URL format: `postgresql://user:password@host:port/database`
- Verify database exists and user has proper permissions

### Authentication Issues
- For development, you can use placeholder values for REPL_ID and REPLIT_DOMAINS
- Ensure SESSION_SECRET is set and kept secure

### Port Issues
- Default port is 5000, change PORT environment variable if needed
- Ensure the port is not already in use

## Production Deployment

1. Set NODE_ENV=production
2. Use a secure SESSION_SECRET
3. Configure proper REPLIT_DOMAINS for your domain
4. Set up a production PostgreSQL database
5. Build the application: `npm run build`
6. Start with: `npm run start`
