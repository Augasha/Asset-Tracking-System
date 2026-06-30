# Electronic Device Inventory & Asset Tracking System

A comprehensive asset management system for tracking electronic devices throughout their lifecycle in an organization.

## Overview

This system helps IT and Administration departments manage company assets including laptops, desktops, monitors, printers, tablets, mobile phones, routers, projectors, scanners, and other electronic equipment.

## Features

- **Dashboard**: Real-time overview of inventory status, assignments, and activities
- **Device Management**: Complete lifecycle tracking of all electronic devices
- **Employee Management**: Employee database with department assignments
- **Department Management**: Organizational structure and asset allocation
- **Asset Assignment**: Track device issuance to employees
- **Device Return**: Record returns and condition updates
- **Condition Tracking**: Monitor device condition history
- **Audit Trail**: Complete action logging and history
- **Search & Filtering**: Advanced search capabilities
- **Reports**: Comprehensive reporting with PDF/Excel export
- **Notifications**: Automated alerts and reminders

## User Roles

- **Administrator**: Full system access
- **IT Officer**: Device management, assignments, reports
- **Department Manager**: View department assets, approve requests
- **Employee**: View assigned devices, submit requests

## Tech Stack

- **Frontend**: React + TypeScript + TailwindCSS + shadcn/ui
- **Backend**: Node.js + Express + TypeScript
- **Database**: PostgreSQL
- **Authentication**: JWT + Role-Based Access Control
- **File Storage**: Local/S3 compatible
- **Reporting**: PDFKit + ExcelJS
- **Barcode/QR**: qrcode library

## Project Structure

```
asset-tracking-system/
├── docs/                  # Documentation
├── backend/              # API server
├── frontend/             # React application
├── database/             # SQL schemas and migrations
└── scripts/              # Utility scripts
```

## Getting Started

See [Implementation Roadmap](docs/IMPLEMENTATION_ROADMAP.md) for detailed setup instructions.

## Documentation

- [System Architecture](docs/SYSTEM_ARCHITECTURE.md)
- [Database Schema](docs/DATABASE_SCHEMA.md)
- [API Documentation](docs/API_ENDPOINTS.md)
- [Functional Requirements](docs/FUNCTIONAL_REQUIREMENTS.md)
- [User Workflows](docs/USER_WORKFLOWS.md)
- [UI Design](docs/UI_DESIGN.md)
- [Implementation Roadmap](docs/IMPLEMENTATION_ROADMAP.md)
