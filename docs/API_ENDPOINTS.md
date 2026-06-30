# API Endpoints Documentation

## Base URL

```
Development: http://localhost:3000/api/v1
Production: https://api.company.com/api/v1
```

## Authentication

All endpoints (except auth endpoints) require a valid JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

## Response Format

### Success Response

```json
{
  "success": true,
  "data": { ... },
  "message": "Operation successful"
}
```

### Error Response

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Error description",
    "details": { ... }
  }
}
```

## Pagination

List endpoints support pagination:

```
?page=1&limit=20&sort=-created_at
```

- `page`: Page number (default: 1)
- `limit`: Items per page (default: 20, max: 100)
- `sort`: Sort field with prefix `-` for descending (default: `-created_at`)

---

## Authentication Endpoints

### POST /auth/register

Register a new user.

**Request Body:**
```json
{
  "email": "user@company.com",
  "password": "SecurePass123!",
  "role": "employee",
  "employee_id": "EMP001"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@company.com",
      "role": "employee"
    },
    "token": "jwt_token",
    "refreshToken": "refresh_token"
  }
}
```

### POST /auth/login

Authenticate user.

**Request Body:**
```json
{
  "email": "user@company.com",
  "password": "SecurePass123!"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "uuid",
      "email": "user@company.com",
      "role": "employee",
      "employee": { ... }
    },
    "token": "jwt_token",
    "refreshToken": "refresh_token"
  }
}
```

### POST /auth/refresh

Refresh access token.

**Request Body:**
```json
{
  "refreshToken": "refresh_token"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "token": "new_jwt_token",
    "refreshToken": "new_refresh_token"
  }
}
```

### POST /auth/logout

Logout user (invalidate refresh token).

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

### GET /auth/me

Get current user profile.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "email": "user@company.com",
    "role": "employee",
    "employee": { ... },
    "permissions": [ ... ]
  }
}
```

---

## Dashboard Endpoints

### GET /dashboard/summary

Get dashboard statistics.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "data": {
    "totalDevices": 150,
    "assignedDevices": 85,
    "availableDevices": 45,
    "maintenanceDevices": 12,
    "problematicDevices": 8,
    "activeAssignments": 85,
    "recentActivities": [ ... ],
    "devicesByType": {
      "laptop": 50,
      "desktop": 30,
      "monitor": 40,
      "printer": 15,
      "other": 15
    },
    "devicesByDepartment": [ ... ]
  }
}
```

### GET /dashboard/recent-activities

Get recent system activities.

**Headers:** `Authorization: Bearer <token>`

**Query:** `?limit=10`

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "action": "device_assigned",
      "entity": "Device",
      "entityId": "uuid",
      "user": "John Doe",
      "timestamp": "2024-01-15T10:30:00Z",
      "details": { ... }
    }
  ]
}
```

---

## Device Endpoints

### GET /devices

Get all devices with filtering and pagination.

**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**
- `page`: Page number
- `limit`: Items per page
- `search`: Search by asset_id, name, serial_number
- `type`: Filter by device type
- `status`: Filter by status
- `condition`: Filter by condition
- `department`: Filter by department_id
- `sort`: Sort field

**Response:**
```json
{
  "success": true,
  "data": {
    "devices": [ ... ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 150,
      "totalPages": 8
    }
  }
}
```

### GET /devices/:id

Get device by ID.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "assetId": "AST-001",
    "name": "MacBook Pro 16\"",
    "type": "laptop",
    "brand": "Apple",
    "model": "MacBook Pro 16\" 2023",
    "serialNumber": "SN123456",
    "purchaseDate": "2023-01-15",
    "purchaseCost": 2499.00,
    "warrantyExpiryDate": "2025-01-15",
    "status": "assigned",
    "condition": "excellent",
    "location": "Building A, Floor 3",
    "imageUrl": "https://...",
    "department": { ... },
    "currentAssignment": { ... },
    "conditionHistory": [ ... ],
    "maintenanceRecords": [ ... ]
  }
}
```

### POST /devices

Create new device.

**Headers:** `Authorization: Bearer <token>`

**Roles:** admin, it_officer

**Request Body:**
```json
{
  "assetId": "AST-001",
  "name": "MacBook Pro 16\"",
  "type": "laptop",
  "brand": "Apple",
  "model": "MacBook Pro 16\" 2023",
  "serialNumber": "SN123456",
  "purchaseDate": "2023-01-15",
  "purchaseCost": 2499.00,
  "warrantyExpiryDate": "2025-01-15",
  "status": "available",
  "condition": "new",
  "location": "Storage Room A",
  "departmentId": "uuid"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "assetId": "AST-001",
    ...
  }
}
```

### PUT /devices/:id

Update device.

**Headers:** `Authorization: Bearer <token>`

**Roles:** admin, it_officer

**Request Body:** Same as POST (all fields optional)

**Response:** Same as GET /devices/:id

### DELETE /devices/:id

Delete device.

**Headers:** `Authorization: Bearer <token>`

**Roles:** admin

**Response:**
```json
{
  "success": true,
  "message": "Device deleted successfully"
}
```

### POST /devices/:id/image

Upload device image.

**Headers:** `Authorization: Bearer <token>`

**Roles:** admin, it_officer

**Request:** multipart/form-data with `image` file

**Response:**
```json
{
  "success": true,
  "data": {
    "imageUrl": "https://..."
  }
}
```

### GET /devices/:id/qr-code

Generate QR code for device.

**Headers:** `Authorization: Bearer <token>`

**Response:** Image (PNG)

### GET /devices/:id/barcode

Generate barcode for device.

**Headers:** `Authorization: Bearer <token>`

**Response:** Image (PNG)

---

## Employee Endpoints

### GET /employees

Get all employees with filtering.

**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**
- `page`, `limit`, `sort`
- `search`: Search by name, employee_id, email
- `department`: Filter by department_id

**Response:**
```json
{
  "success": true,
  "data": {
    "employees": [ ... ],
    "pagination": { ... }
  }
}
```

### GET /employees/:id

Get employee by ID.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "employeeId": "EMP001",
    "fullName": "John Doe",
    "email": "john.doe@company.com",
    "phone": "+1-555-0123",
    "jobTitle": "Software Engineer",
    "department": { ... },
    "user": { ... },
    "activeAssignments": [ ... ],
    "assignmentHistory": [ ... ]
  }
}
```

### POST /employees

Create new employee.

**Headers:** `Authorization: Bearer <token>`

**Roles:** admin, it_officer

**Request Body:**
```json
{
  "employeeId": "EMP001",
  "fullName": "John Doe",
  "email": "john.doe@company.com",
  "phone": "+1-555-0123",
  "jobTitle": "Software Engineer",
  "departmentId": "uuid",
  "userId": "uuid"
}
```

**Response:** Same as GET /employees/:id

### PUT /employees/:id

Update employee.

**Headers:** `Authorization: Bearer <token>`

**Roles:** admin, it_officer

**Request Body:** Same as POST (all fields optional)

**Response:** Same as GET /employees/:id

### DELETE /employees/:id

Delete employee.

**Headers:** `Authorization: Bearer <token>`

**Roles:** admin

**Response:**
```json
{
  "success": true,
  "message": "Employee deleted successfully"
}
```

---

## Department Endpoints

### GET /departments

Get all departments.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "code": "IT",
      "name": "Information Technology",
      "description": "IT infrastructure and support",
      "manager": { ... },
      "deviceCount": 50,
      "employeeCount": 25
    }
  ]
}
```

### GET /departments/:id

Get department by ID.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "code": "IT",
    "name": "Information Technology",
    "description": "IT infrastructure and support",
    "manager": { ... },
    "devices": [ ... ],
    "employees": [ ... ]
  }
}
```

### GET /departments/:id/assets

Get department assets.

**Headers:** `Authorization: Bearer <token>`

**Query:** `?status=assigned&type=laptop`

**Response:**
```json
{
  "success": true,
  "data": {
    "devices": [ ... ],
    "summary": {
      "total": 50,
      "assigned": 35,
      "available": 10,
      "maintenance": 5
    }
  }
}
```

### POST /departments

Create new department.

**Headers:** `Authorization: Bearer <token>`

**Roles:** admin

**Request Body:**
```json
{
  "code": "IT",
  "name": "Information Technology",
  "description": "IT infrastructure and support",
  "managerId": "uuid"
}
```

**Response:** Same as GET /departments/:id

### PUT /departments/:id

Update department.

**Headers:** `Authorization: Bearer <token>`

**Roles:** admin

**Request Body:** Same as POST (all fields optional)

**Response:** Same as GET /departments/:id

### DELETE /departments/:id

Delete department.

**Headers:** `Authorization: Bearer <token>`

**Roles:** admin

**Response:**
```json
{
  "success": true,
  "message": "Department deleted successfully"
}
```

---

## Assignment Endpoints

### GET /assignments

Get all assignments.

**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**
- `page`, `limit`, `sort`
- `device`: Filter by device_id
- `employee`: Filter by employee_id
- `status`: Filter by status (active, returned)
- `department`: Filter by department_id
- `dateFrom`, `dateTo`: Date range filter

**Response:**
```json
{
  "success": true,
  "data": {
    "assignments": [ ... ],
    "pagination": { ... }
  }
}
```

### GET /assignments/:id

Get assignment by ID.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "device": { ... },
    "employee": { ... },
    "conditionBefore": "excellent",
    "issuedDate": "2024-01-15",
    "issuedTime": "10:30:00",
    "expectedReturnDate": "2024-07-15",
    "issuingOfficer": { ... },
    "notes": "Standard assignment",
    "isActive": true,
    "returnRecord": null,
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

### POST /assignments

Assign device to employee.

**Headers:** `Authorization: Bearer <token>`

**Roles:** admin, it_officer

**Request Body:**
```json
{
  "deviceId": "uuid",
  "employeeId": "uuid",
  "conditionBefore": "excellent",
  "issuedDate": "2024-01-15",
  "issuedTime": "10:30:00",
  "expectedReturnDate": "2024-07-15",
  "notes": "Standard assignment"
}
```

**Response:** Same as GET /assignments/:id

### PUT /assignments/:id

Update assignment.

**Headers:** `Authorization: Bearer <token>`

**Roles:** admin, it_officer

**Request Body:** Same as POST (all fields optional)

**Response:** Same as GET /assignments/:id

### POST /assignments/:id/return

Return assigned device.

**Headers:** `Authorization: Bearer <token>`

**Roles:** admin, it_officer

**Request Body:**
```json
{
  "returnDate": "2024-07-15",
  "returnTime": "14:30:00",
  "conditionAfter": "good",
  "remarks": "Minor wear and tear"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "assignment": { ... },
    "returnRecord": { ... }
  }
}
```

---

## Return Endpoints

### GET /returns

Get all return records.

**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**
- `page`, `limit`, `sort`
- `assignment`: Filter by assignment_id
- `device`: Filter by device_id
- `employee`: Filter by employee_id
- `dateFrom`, `dateTo`: Date range filter

**Response:**
```json
{
  "success": true,
  "data": {
    "returns": [ ... ],
    "pagination": { ... }
  }
}
```

### GET /returns/:id

Get return record by ID.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "assignment": { ... },
    "returnDate": "2024-07-15",
    "returnTime": "14:30:00",
    "conditionAfter": "good",
    "receivingOfficer": { ... },
    "remarks": "Minor wear and tear",
    "createdAt": "2024-07-15T14:30:00Z"
  }
}
```

---

## Condition Endpoints

### GET /devices/:id/conditions

Get device condition history.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "condition": "excellent",
      "notes": "Initial condition",
      "changedBy": { ... },
      "changedAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

### POST /devices/:id/conditions

Update device condition.

**Headers:** `Authorization: Bearer <token>`

**Roles:** admin, it_officer

**Request Body:**
```json
{
  "condition": "good",
  "notes": "Minor scratches on lid"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "condition": "good",
    "notes": "Minor scratches on lid",
    "changedBy": { ... },
    "changedAt": "2024-07-15T14:30:00Z"
  }
}
```

---

## Maintenance Endpoints

### GET /maintenance

Get all maintenance records.

**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**
- `page`, `limit`, `sort`
- `device`: Filter by device_id
- `type`: Filter by maintenance type
- `status`: Filter by status
- `dateFrom`, `dateTo`: Date range filter

**Response:**
```json
{
  "success": true,
  "data": {
    "records": [ ... ],
    "pagination": { ... }
  }
}
```

### GET /maintenance/:id

Get maintenance record by ID.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "device": { ... },
    "type": "corrective",
    "description": "Screen replacement",
    "startDate": "2024-06-01",
    "endDate": "2024-06-03",
    "cost": 150.00,
    "technician": "Tech Service Inc",
    "status": "completed",
    "createdAt": "2024-06-01T09:00:00Z"
  }
}
```

### POST /maintenance

Create maintenance record.

**Headers:** `Authorization: Bearer <token>`

**Roles:** admin, it_officer

**Request Body:**
```json
{
  "deviceId": "uuid",
  "type": "corrective",
  "description": "Screen replacement",
  "startDate": "2024-06-01",
  "endDate": "2024-06-03",
  "cost": 150.00,
  "technician": "Tech Service Inc",
  "status": "scheduled"
}
```

**Response:** Same as GET /maintenance/:id

### PUT /maintenance/:id

Update maintenance record.

**Headers:** `Authorization: Bearer <token>`

**Roles:** admin, it_officer

**Request Body:** Same as POST (all fields optional)

**Response:** Same as GET /maintenance/:id

### DELETE /maintenance/:id

Delete maintenance record.

**Headers:** `Authorization: Bearer <token>`

**Roles:** admin

**Response:**
```json
{
  "success": true,
  "message": "Maintenance record deleted successfully"
}
```

---

## Report Endpoints

### GET /reports/department-assets

Generate department assets report.

**Headers:** `Authorization: Bearer <token>`

**Query:**
- `departmentId`: Filter by department (optional)
- `format`: pdf or excel (default: pdf)

**Response:** File download (PDF or Excel)

### GET /reports/employee-assignments

Generate employee assignments report.

**Headers:** `Authorization: Bearer <token>`

**Query:**
- `employeeId`: Filter by employee (optional)
- `departmentId`: Filter by department (optional)
- `format`: pdf or excel

**Response:** File download

### GET /reports/available-assets

Generate available assets report.

**Headers:** `Authorization: Bearer <token>`

**Query:**
- `type`: Filter by device type (optional)
- `format`: pdf or excel

**Response:** File download

### GET /reports/damaged-assets

Generate damaged assets report.

**Headers:** `Authorization: Bearer <token>`

**Query:**
- `format`: pdf or excel

**Response:** File download

### GET /reports/lost-assets

Generate lost assets report.

**Headers:** `Authorization: Bearer <token>`

**Query:**
- `format`: pdf or excel

**Response:** File download

### GET /reports/assignment-history

Generate assignment history report.

**Headers:** `Authorization: Bearer <token>`

**Query:**
- `dateFrom`, `dateTo`: Date range
- `format`: pdf or excel

**Response:** File download

### GET /reports/condition-report

Generate device condition report.

**Headers:** `Authorization: Bearer <token>`

**Query:**
- `condition`: Filter by condition (optional)
- `format`: pdf or excel

**Response:** File download

### GET /reports/utilization

Generate asset utilization report.

**Headers:** `Authorization: Bearer <token>`

**Query:**
- `dateFrom`, `dateTo`: Date range
- `format`: pdf or excel

**Response:** File download

---

## Notification Endpoints

### GET /notifications

Get user notifications.

**Headers:** `Authorization: Bearer <token>`

**Query:** `?unreadOnly=true`

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "type": "return_reminder",
      "title": "Device Return Due",
      "message": "Device AST-001 is due for return on 2024-07-15",
      "isRead": false,
      "createdAt": "2024-07-10T09:00:00Z"
    }
  ]
}
```

### PUT /notifications/:id/read

Mark notification as read.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "message": "Notification marked as read"
}
```

### PUT /notifications/read-all

Mark all notifications as read.

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "message": "All notifications marked as read"
}
```

---

## Audit Log Endpoints

### GET /audit-logs

Get audit logs.

**Headers:** `Authorization: Bearer <token>`

**Roles:** admin, it_officer

**Query Parameters:**
- `page`, `limit`, `sort`
- `user`: Filter by user_id
- `action`: Filter by action type
- `entity`: Filter by entity_type
- `dateFrom`, `dateTo`: Date range filter

**Response:**
```json
{
  "success": true,
  "data": {
    "logs": [ ... ],
    "pagination": { ... }
  }
}
```

### GET /audit-logs/:id

Get audit log by ID.

**Headers:** `Authorization: Bearer <token>`

**Roles:** admin, it_officer

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "user": { ... },
    "action": "device_created",
    "entityType": "Device",
    "entityId": "uuid",
    "oldValue": null,
    "newValue": { ... },
    "ipAddress": "192.168.1.1",
    "userAgent": "Mozilla/5.0...",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

---

## Search Endpoints

### GET /search

Global search across entities.

**Headers:** `Authorization: Bearer <token>`

**Query:**
- `q`: Search query
- `type`: Filter by entity type (device, employee, assignment, all)

**Response:**
```json
{
  "success": true,
  "data": {
    "devices": [ ... ],
    "employees": [ ... ],
    "assignments": [ ... ]
  }
}
```

---

## Error Codes

| Code | Description |
|------|-------------|
| AUTH_001 | Invalid credentials |
| AUTH_002 | Token expired |
| AUTH_003 | Invalid token |
| AUTH_004 | Insufficient permissions |
| DEV_001 | Device not found |
| DEV_002 | Device already assigned |
| DEV_003 | Invalid device status |
| EMP_001 | Employee not found |
| DEP_001 | Department not found |
| ASG_001 | Assignment not found |
| ASG_002 | Device not available for assignment |
| VAL_001 | Validation error |
| SRV_001 | Internal server error |
