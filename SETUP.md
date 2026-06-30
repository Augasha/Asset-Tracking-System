# Setup Guide

This guide will help you set up the Electronic Device Inventory & Asset Tracking System development environment.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **PostgreSQL** (v15 or higher) - [Download](https://www.postgresql.org/download/)
- **Git** - [Download](https://git-scm.com/downloads)

## Project Structure

```
asset-tracking-system/
├── backend/          # Node.js + Express + TypeScript API
├── frontend/         # React + Vite + TypeScript UI
├── database/         # SQL schemas and migrations
├── docs/            # Documentation
└── scripts/         # Utility scripts
```

## Step 1: Clone the Repository

```bash
git clone <repository-url>
cd asset-tracking-system
```

##步骤 2: Set Up PostgreSQL Database

### Option A: Local PostgreSQL Installation

1. Install PostgreSQL on your machine
2. Create a new database:

```sql
CREATE DATABASE asset_tracking;
CREATE USER asset_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE asset_tracking TO asset_user;
```

### Option B: Docker (Recommended for Development)

```bash
docker run --name asset-tracking-db \
  -e POSTGRES_USER=asset_user \
  -e POSTGRES_PASSWORD=your_password \
  -e POSTGRES_DB=asset_tracking \
  -p 5432:5432 \
  -d postgres:15
```

## Step 3: Backend Setup

### 3.1 Install Dependencies

```bash
cd backend
npm install
```

### 3.2 Configure Environment Variables

Copy the example environment file:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
# Database
DATABASE_URL="postgresql://asset_user:your_password@localhost:5432/asset_tracking?schema=public"

# Server
PORT=3000
NODE_ENV=development

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

# CORS
CORS_ORIGIN=http://localhost:5173

# File Upload
MAX_FILE_SIZE=5242880
UPLOAD_DIR=./uploads

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### 3.3 Set Up Database Schema

Generate Prisma client and run migrations:

```bash
npx prisma generate
npx prisma migrate dev --name init
```

This will create the database schema based on `prisma/schema.prisma`.

### 3.4 Seed Database (Optional)

To populate the database with sample data:

```bash
npm run seed
```

### 3.5 Start Backend Server

For development with hot reload:

```bash
npm run dev
```

For production:

```bash
npm run build
npm start
```

The backend server will run on `http://localhost:3000`

## Step 4: Frontend Setup

### 4.1 Install Dependencies

```bash
cd frontend
npm install
```

### 4.2 Configure Environment Variables

Copy the example environment file:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
VITE_API_URL=http://localhost:3000/api/v1
```

### 4.3 Start Frontend Development Server

```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## Step 5: Verify Installation

1. Open your browser and navigate to `http://localhost:5173`
2. You should see the login page
3. Test the API by visiting `http://localhost:3000/api/v1`
4. Check the health endpoint at `http://localhost:3000/health`

## Development Workflow

### Backend Development

```bash
# Start development server with hot reload
npm run dev

# Run linter
npm run lint

# Fix linting issues
npm run lint:fix

# Format code
npm run format

# Run tests
npm test

# Build for production
npm run build
```

### Frontend Development

```bash
# Start development server with hot reload
npm run dev

# Run linter
npm run lint

# Fix linting issues
npm run lint:fix

# Format code
npm run format

# Build for production
npm run build

# Preview production build
npm run preview
```

### Database Operations

```bash
# Generate Prisma client
npx prisma generate

# Create and run migration
npx prisma migrate dev --name migration_name

# Reset database (WARNING: deletes all data)
npx prisma migrate reset

# Open Prisma Studio (GUI for database)
npx prisma studio

# Seed database with sample data
npm run seed
```

## Troubleshooting

### Port Already in Use

If you get an error that port 3000 or 5173 is already in use:

```bash
# Find process using the port (Windows)
netstat -ano | findstr :3000

# Kill the process
taskkill /PID <PID> /F

# Or change the port in .env files
```

### Database Connection Issues

1. Verify PostgreSQL is running
2. Check your DATABASE_URL in `.env`
3. Ensure the database exists
4. Check database credentials

### Module Not Found Errors

If you see "Module not found" errors:

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Prisma Issues

```bash
# Regenerate Prisma client
npx prisma generate

# Reset migrations
npx prisma migrate reset
```

## IDE Setup

### VS Code Extensions (Recommended)

- ESLint
- Prettier
- Prisma
- TypeScript and JavaScript Language Features
- Tailwind CSS IntelliSense

### VS Code Settings

Create `.vscode/settings.json`:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "typescript.tsdk": "frontend/node_modules/typescript/lib",
  "typescript.enablePromptUseWorkspaceTsdk": true
}
```

## Production Deployment

### Backend Deployment

1. Set `NODE_ENV=production` in environment variables
2. Build the project: `npm run build`
3. Start the server: `npm start`
4. Use a process manager like PM2 for production

### Frontend Deployment

1. Build the project: `npm run build`
2. Deploy the `dist/` folder to your hosting service
3. Configure your hosting to serve `index.html` for all routes

## Additional Resources

- [Backend Documentation](docs/SYSTEM_ARCHITECTURE.md)
- [API Documentation](docs/API_ENDPOINTS.md)
- [Database Schema](docs/DATABASE_SCHEMA.md)
- [Implementation Roadmap](docs/IMPLEMENTATION_ROADMAP.md)

## Support

If you encounter any issues:

1. Check the troubleshooting section above
2. Review the documentation in the `docs/` folder
3. Check the GitHub Issues page

## Next Steps

After completing the setup:

1. Review the [Implementation Roadmap](docs/IMPLEMENTATION_ROADMAP.md)
2. Start with Phase 2: Backend Core (Authentication & Authorization)
3. Follow the roadmap for feature implementation
