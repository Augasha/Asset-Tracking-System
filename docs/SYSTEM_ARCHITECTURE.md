# System Architecture

## Overview

The Electronic Device Inventory & Asset Tracking System follows a modern three-tier architecture with separation of concerns between presentation, business logic, and data layers.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                         Client Layer                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │   Web App    │  │  Mobile App  │  │   Admin UI   │     │
│  │  (React)     │  │ (Responsive) │  │  (React)     │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ HTTPS/REST API
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      Application Layer                       │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              API Gateway / Express Server            │   │
│  └──────────────────────────────────────────────────────┘   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │   Auth       │  │   Business   │  │   Reporting  │     │
│  │   Service    │  │   Logic      │  │   Service    │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │   Asset      │  │   Employee   │  │   Notification│     │
│  │   Service    │  │   Service    │  │   Service    │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ PostgreSQL
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                        Data Layer                            │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │   Primary    │  │   Backup     │  │   File       │     │
│  │   Database   │  │   Database   │  │   Storage    │     │
│  │ (PostgreSQL) │  │ (PostgreSQL) │  │  (Local/S3)  │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
└─────────────────────────────────────────────────────────────┘
```

## Component Architecture

### Frontend (React + TypeScript)

```
frontend/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── common/         # Shared components
│   │   ├── dashboard/      # Dashboard widgets
│   │   ├── devices/        # Device-related components
│   │   ├── employees/      # Employee-related components
│   │   └── reports/        # Reporting components
│   ├── pages/              # Page-level components
│   │   ├── Dashboard.tsx
│   │   ├── Devices.tsx
│   │   ├── Employees.tsx
│   │   ├── Assignments.tsx
│   │   └── Reports.tsx
│   ├── services/           # API service layer
│   │   ├── api.ts
│   │   ├── auth.ts
│   │   └── devices.ts
│   ├── hooks/              # Custom React hooks
│   ├── store/              # State management (Zustand/Redux)
│   ├── types/              # TypeScript type definitions
│   └── utils/              # Utility functions
```

### Backend (Node.js + Express + TypeScript)

```
backend/
├── src/
│   ├── controllers/        # Request handlers
│   │   ├── auth.controller.ts
│   │   ├── device.controller.ts
│   │   ├── employee.controller.ts
│   │   ├── assignment.controller.ts
│   │   └── report.controller.ts
│   ├── services/           # Business logic
│   │   ├── auth.service.ts
│   │   ├── device.service.ts
│   │   ├── employee.service.ts
│   │   ├── assignment.service.ts
│   │   └── notification.service.ts
│   ├── models/             # Database models (ORM)
│   │   ├── User.ts
│   │   ├── Device.ts
│   │   ├── Employee.ts
│   │   └── Assignment.ts
│   ├── middleware/         # Express middleware
│   │   ├── auth.middleware.ts
│   │   ├── rbac.middleware.ts
│   │   ├── validation.middleware.ts
│   │   └── error.middleware.ts
│   ├── routes/             # API route definitions
│   │   ├── auth.routes.ts
│   │   ├── device.routes.ts
│   │   ├── employee.routes.ts
│   │   └── assignment.routes.ts
│   ├── validators/         # Request validation schemas
│   ├── utils/              # Utility functions
│   └── config/             # Configuration files
```

## Database Architecture

### Primary Database (PostgreSQL)

- **Connection Pooling**: pg library with connection pool
- **ORM**: Prisma or TypeORM for type-safe database access
- **Migrations**: Version-controlled schema changes
- **Backup**: Daily automated backups with point-in-time recovery

### File Storage

- **Development**: Local filesystem storage
- **Production**: AWS S3 or compatible object storage
- **Types**: Device images, documents, exports

## Security Architecture

### Authentication

- **JWT Tokens**: Access tokens (15 min) + Refresh tokens (7 days)
- **Password Hashing**: bcrypt with salt rounds
- **Session Management**: Redis-based session store

### Authorization

- **Role-Based Access Control (RBAC)**: 4 roles (Admin, IT Officer, Dept Manager, Employee)
- **Permission Matrix**: Fine-grained permissions per module
- **Middleware**: Route-level permission checks

### Data Security

- **Encryption**: TLS 1.3 for all communications
- **Input Validation**: Zod schemas for request validation
- **SQL Injection Prevention**: Parameterized queries via ORM
- **XSS Protection**: Input sanitization and CSP headers
- **CSRF Protection**: Token-based CSRF protection

## API Architecture

### RESTful API Design

- **Base URL**: `/api/v1`
- **Content-Type**: application/json
- **Authentication**: Bearer token in Authorization header
- **Pagination**: Cursor-based for large datasets
- **Filtering**: Query parameters for filtering and sorting
- **Rate Limiting**: Per-user rate limits

### API Versioning

- URL-based versioning: `/api/v1/`, `/api/v2/`
- Backward compatibility maintained for at least 2 versions
- Deprecation warnings in response headers

## Integration Architecture

### External Services

- **Email Service**: SendGrid/SES for notifications
- **SMS Service**: Twilio for SMS alerts
- **Barcode Generation**: qrcode library
- **PDF Generation**: PDFKit
- **Excel Export**: ExcelJS

### Webhooks (Future)

- Asset assignment events
- Return notifications
- Maintenance alerts

## Deployment Architecture

### Development Environment

- **Frontend**: Vite dev server (port 5173)
- **Backend**: Express server (port 3000)
- **Database**: Local PostgreSQL (port 5432)
- **Hot Reload**: Vite HMR + Nodemon

### Production Environment

- **Frontend**: Static files served via CDN (Cloudflare/AWS CloudFront)
- **Backend**: Node.js on AWS ECS/DigitalOcean App Platform
- **Database**: AWS RDS PostgreSQL (Multi-AZ)
- **Load Balancer**: AWS ALB or Nginx
- **SSL/TLS**: Let's Encrypt or AWS Certificate Manager
- **Monitoring**: CloudWatch/DataDog
- **Logging**: CloudWatch Logs/Elastic Stack

## Scalability Considerations

### Horizontal Scaling

- Stateless API servers for easy horizontal scaling
- Database read replicas for query scaling
- CDN for static asset delivery
- Caching layer (Redis) for frequently accessed data

### Performance Optimization

- Database indexing on frequently queried columns
- Query optimization and N+1 prevention
- Frontend code splitting and lazy loading
- Image optimization and CDN delivery
- API response caching where appropriate

## Monitoring & Observability

### Application Monitoring

- **Health Checks**: `/health` endpoint
- **Metrics**: Custom metrics for business KPIs
- **Logging**: Structured JSON logs
- **Error Tracking**: Sentry for error monitoring

### Database Monitoring

- **Query Performance**: Slow query logging
- **Connection Pool**: Pool utilization metrics
- **Replication Lag**: Monitor replica lag
- **Storage**: Disk space and growth trends

## Disaster Recovery

### Backup Strategy

- **Database**: Daily full backups + hourly WAL archives
- **Retention**: 30 days daily, 12 weeks weekly, 12 months monthly
- **File Storage**: Versioned backups with 90-day retention
- **Testing**: Monthly restore testing

### High Availability

- **Database**: Multi-AZ deployment with automatic failover
- **Application**: Multiple instances behind load balancer
- **CDN**: Global edge network for frontend
- **DNS**: Route53 with health checks

## Development Workflow

### Git Workflow

- **Main Branch**: Production-ready code
- **Develop Branch**: Integration branch
- **Feature Branches**: `feature/` prefix
- **Hotfix Branches**: `hotfix/` prefix for urgent fixes

### CI/CD Pipeline

- **GitHub Actions** or **GitLab CI**
- **Stages**: Lint → Test → Build → Deploy
- **Environments**: Dev → Staging → Production
- **Automated Tests**: Unit, integration, and E2E tests
- **Code Quality**: ESLint, Prettier, SonarQube

## Technology Stack Summary

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Frontend | React 18 + TypeScript | UI Framework |
| Styling | TailwindCSS + shadcn/ui | Component styling |
| State | Zustand | Client state management |
| Backend | Node.js + Express | API Server |
| Database | PostgreSQL | Primary database |
| ORM | Prisma/TypeORM | Database access |
| Auth | JWT + bcrypt | Authentication |
| Validation | Zod | Request validation |
| Testing | Jest + Playwright | Unit & E2E tests |
| Build | Vite | Frontend build tool |
| Deployment | Docker + AWS ECS | Container deployment |
