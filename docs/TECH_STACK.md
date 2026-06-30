# Tech Stack

This document outlines the coding languages, frameworks, libraries, and tools used in the Electronic Device Inventory & Asset Tracking System.

## Overview

The project uses a modern full-stack architecture with TypeScript as the primary language for both backend and frontend development.

## Backend

### Core Language
- **TypeScript** (v5.3.3) - Statically typed superset of JavaScript

### Runtime & Framework
- **Node.js** (v18+) - JavaScript runtime
- **Express** (v4.18.2) - Web application framework

### Database & ORM
- **PostgreSQL** (v15+) - Relational database
- **Prisma** (v5.7.0) - Type-safe ORM for database operations

### Authentication & Security
- **jsonwebtoken** (v9.0.2) - JWT token generation and verification
- **bcrypt** (v5.1.1) - Password hashing
- **helmet** (v7.1.0) - Security headers for Express
- **express-rate-limit** (v7.1.5) - Rate limiting middleware

### Validation
- **Zod** (v3.22.4) - Schema validation and TypeScript type inference

### CORS & Middleware
- **cors** (v2.8.5) - Cross-Origin Resource Sharing
- **dotenv** (v16.3.1) - Environment variable management
- **multer** (v1.4.5-lts.1) - File upload handling

### Development Tools
- **tsx** - TypeScript execution engine for development
- **ts-node** - TypeScript execution for Node.js
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Jest** - Testing framework

## Frontend

### Core Language
- **TypeScript** (v5.3.3) - Statically typed superset of JavaScript

### Build Tool & Framework
- **Vite** (v5.0.11) - Fast build tool and dev server
- **React** (v18.2.0) - UI library
- **React DOM** (v18.2.0) - React DOM renderer

### Routing
- **React Router DOM** (v6.21.3) - Client-side routing

### State Management
- **Zustand** (v4.4.7) - Lightweight state management
- **TanStack Query** (v5.17.9) - Server state management and caching

### Form Handling
- **React Hook Form** (v7.49.3) - Form state management
- **Zod** (v3.22.4) - Form validation

### UI & Styling
- **TailwindCSS** (v3.4.1) - Utility-first CSS framework
- **PostCSS** (v8.4.33) - CSS transformation
- **Autoprefixer** (v10.4.16) - CSS vendor prefixing
- **clsx** (v2.1.0) - Conditional class names
- **tailwind-merge** (v2.2.0) - Tailwind class merging

### Icons
- **Lucide React** (v0.303.0) - Icon library

### Data Visualization
- **Recharts** (v2.10.3) - Charting library

### HTTP Client
- **Axios** (v1.6.5) - HTTP client for API requests

### Development Tools
- **@vitejs/plugin-react** (v4.2.1) - Vite plugin for React
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **TypeScript ESLint** - TypeScript linting rules

## Database

### Database System
- **PostgreSQL** (v15+) - Open-source relational database

### Key Features Used
- UUID primary keys
- JSONB for flexible data storage
- Enum types for fixed values
- Foreign key relationships
- Indexes for performance
- Database triggers (planned)

## DevOps & CI/CD

### Version Control
- **Git** - Version control system
- **GitHub** - Code hosting and collaboration

### CI/CD
- **GitHub Actions** - Automated workflows for:
  - Linting
  - Testing
  - Building
  - Deployment

### Containerization (Planned)
- **Docker** - Container orchestration
- **Docker Compose** - Multi-container Docker applications

## Development Environment

### Code Editor
- **VS Code** (recommended) with extensions:
  - ESLint
  - Prettier
  - Prisma
  - TypeScript and JavaScript Language Features
  - Tailwind CSS IntelliSense

### Package Managers
- **npm** - Node package manager (primary)
- **pnpm** (optional) - Faster, disk space efficient package manager

## Code Quality Tools

### Linting
- **ESLint** with:
  - TypeScript ESLint plugin
  - Prettier ESLint plugin
  - React Hooks plugin
  - React Refresh plugin

### Formatting
- **Prettier** with:
  - Tailwind CSS plugin
  - Consistent code style across project

### Type Checking
- **TypeScript** with strict mode enabled

## Testing (Planned)

### Unit Testing
- **Jest** - Testing framework
- **@testing-library/react** - React component testing

### Integration Testing
- **Supertest** - HTTP assertion library
- **Jest** - Test runner

### E2E Testing (Planned)
- **Playwright** - End-to-end testing

## Deployment (Planned)

### Backend Deployment
- **AWS ECS** (Elastic Container Service) or
- **DigitalOcean App Platform** or
- **Heroku**

### Frontend Deployment
- **Vercel** or
- **Netlify** or
- **AWS S3 + CloudFront**

### Database Hosting
- **AWS RDS** (PostgreSQL) or
- **DigitalOcean Managed Database** or
- **Supabase**

## Documentation

### Documentation Format
- **Markdown** (.md files)

### API Documentation
- Swagger/OpenAPI (planned)

## Summary Table

| Component | Language/Technology | Version | Purpose |
|-----------|-------------------|---------|---------|
| Backend Language | TypeScript | 5.3.3 | Type-safe backend development |
| Frontend Language | TypeScript | 5.3.3 | Type-safe frontend development |
| Backend Runtime | Node.js | 18+ | JavaScript runtime |
| Backend Framework | Express | 4.18.2 | Web framework |
| Frontend Framework | React | 18.2.0 | UI library |
| Build Tool | Vite | 5.0.11 | Fast build tool |
| Database | PostgreSQL | 15+ | Relational database |
| ORM | Prisma | 5.7.0 | Database ORM |
| Styling | TailwindCSS | 3.4.1 | CSS framework |
| State Management | Zustand | 4.4.7 | Client state |
| API Client | Axios | 1.6.5 | HTTP requests |
| Authentication | JWT | 9.0.2 | Token-based auth |
| Validation | Zod | 3.22.4 | Schema validation |
| CI/CD | GitHub Actions | - | Automation |

## Why This Stack?

### TypeScript
- Type safety reduces runtime errors
- Better IDE support with autocomplete
- Easier refactoring
- Self-documenting code

### Express
- Minimal and flexible
- Large ecosystem of middleware
- Well-established and battle-tested

### React
- Component-based architecture
- Large community and ecosystem
- Virtual DOM for performance
- Hooks for state management

### PostgreSQL
- ACID compliance
- Advanced features (JSONB, full-text search)
- Scalable and reliable
- Strong data integrity

### Prisma
- Type-safe database access
- Auto-generated TypeScript types
- Excellent migration system
- Great developer experience

### TailwindCSS
- Utility-first approach
- Highly customizable
- Small bundle size
- Rapid UI development

## Future Enhancements

The following technologies may be added in the future:

- **GraphQL** - Alternative to REST API
- **Redis** - Caching layer
- **Socket.io** - Real-time notifications
- **AWS S3** - File storage
- **Elasticsearch** - Advanced search capabilities
- **Next.js** - Consideration for SSR/SSG
