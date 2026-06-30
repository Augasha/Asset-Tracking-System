# Database Schema

## Entity Relationship Diagram

```
┌─────────────┐       ┌─────────────┐       ┌─────────────┐
│   Users     │       │  Employees  │       │ Departments │
├─────────────┤       ├─────────────┤       ├─────────────┤
│ id (PK)     │◄──────│ id (PK)     │◄──────│ id (PK)     │
│ email       │       │ user_id (FK)│       │ name        │
│ password    │       │ employee_id │       │ code        │
│ role        │       │ full_name   │       │ description │
│ created_at  │       │ department  │       │ created_at  │
│ updated_at  │       │ job_title   │       │ updated_at  │
└─────────────┘       │ email       │       └─────────────┘
                      │ phone       │
                      │ created_at  │
                      │ updated_at  │
                      └─────────────┘
                             │
                             │
                             ▼
                      ┌─────────────┐
                      │  Devices    │
                      ├─────────────┤
                      │ id (PK)     │
                      │ asset_id    │
                      │ name        │
                      │ type        │
                      │ brand       │
                      │ model       │
                      │ serial_no   │
                      │ purchase_dt │
                      │ cost        │
                      │ warranty_dt │
                      │ status      │
                      │ condition   │
                      │ location    │
                      │ image_url   │
                      │ dept_id (FK)│
                      │ created_at  │
                      │ updated_at  │
                      └─────────────┘
                             │
                             │
              ┌──────────────┴──────────────┐
              │                             │
              ▼                             ▼
┌─────────────────────┐         ┌─────────────────────┐
│ DeviceAssignments   │         │ DeviceConditions    │
├─────────────────────┤         ├─────────────────────┤
│ id (PK)             │         │ id (PK)             │
│ device_id (FK)      │◄────────│ device_id (FK)      │
│ employee_id (FK)    │         │ condition           │
│ condition_before    │         │ notes               │
│ issued_date         │         │ changed_by (FK)     │
│ issued_time         │         │ changed_at          │
│ expected_return_dt  │         └─────────────────────┘
│ issuing_officer (FK)│
│ notes               │
│ created_at          │
│ updated_at          │
└─────────────────────┘
              │
              │
              ▼
┌─────────────────────┐
│ DeviceReturns       │
├─────────────────────┤
│ id (PK)             │
│ assignment_id (FK)  │
│ return_date         │
│ return_time         │
│ condition_after     │
│ receiving_officer   │
│ remarks             │
│ created_at          │
└─────────────────────┘

┌─────────────────────┐         ┌─────────────────────┐
│ MaintenanceRecords  │         │ AuditLogs           │
├─────────────────────┤         ├─────────────────────┤
│ id (PK)             │         │ id (PK)             │
│ device_id (FK)      │         │ user_id (FK)        │
│ type                │         │ action              │
│ description         │         │ entity_type         │
│ start_date          │         │ entity_id           │
│ end_date            │         │ old_value           │
│ cost                │         │ new_value           │
│ technician          │         │ ip_address          │
│ status              │         │ user_agent          │
│ created_at          │         │ created_at          │
└─────────────────────┘         └─────────────────────┘
```

## Table Definitions

### 1. Users

System users with authentication credentials and roles.

```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL CHECK (role IN ('admin', 'it_officer', 'dept_manager', 'employee')),
    is_active BOOLEAN DEFAULT true,
    last_login_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
```

### 2. Departments

Organizational departments.

```sql
CREATE TABLE departments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    manager_id UUID REFERENCES employees(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_departments_code ON departments(code);
```

### 3. Employees

Employee information linked to system users.

```sql
CREATE TABLE employees (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    employee_id VARCHAR(50) UNIQUE NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    department_id UUID REFERENCES departments(id),
    job_title VARCHAR(255),
    email VARCHAR(255),
    phone VARCHAR(50),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_employees_employee_id ON employees(employee_id);
CREATE INDEX idx_employees_department ON employees(department_id);
CREATE INDEX idx_employees_user ON employees(user_id);
```

### 4. Devices

Electronic device inventory.

```sql
CREATE TABLE devices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    asset_id VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(50) NOT NULL CHECK (type IN ('laptop', 'desktop', 'monitor', 'printer', 'tablet', 'mobile', 'router', 'projector', 'scanner', 'other')),
    brand VARCHAR(100),
    model VARCHAR(100),
    serial_number VARCHAR(100) UNIQUE,
    purchase_date DATE,
    purchase_cost DECIMAL(12, 2),
    warranty_expiry_date DATE,
    status VARCHAR(50) NOT NULL DEFAULT 'available' CHECK (status IN ('available', 'assigned', 'under_maintenance', 'lost', 'damaged', 'retired')),
    condition VARCHAR(50) NOT NULL DEFAULT 'new' CHECK (condition IN ('new', 'excellent', 'good', 'fair', 'damaged', 'under_repair', 'lost', 'retired')),
    location VARCHAR(255),
    image_url TEXT,
    document_url TEXT,
    department_id UUID REFERENCES departments(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_devices_asset_id ON devices(asset_id);
CREATE INDEX idx_devices_serial ON devices(serial_number);
CREATE INDEX idx_devices_type ON devices(type);
CREATE INDEX idx_devices_status ON devices(status);
CREATE INDEX idx_devices_department ON devices(department_id);
CREATE INDEX idx_devices_warranty ON devices(warranty_expiry_date);
```

### 5. DeviceAssignments

Device assignment records to employees.

```sql
CREATE TABLE device_assignments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    device_id UUID NOT NULL REFERENCES devices(id),
    employee_id UUID NOT NULL REFERENCES employees(id),
    condition_before VARCHAR(50) NOT NULL,
    issued_date DATE NOT NULL,
    issued_time TIME NOT NULL,
    expected_return_date DATE,
    issuing_officer_id UUID REFERENCES users(id),
    notes TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(device_id, is_active) WHERE is_active = true
);

CREATE INDEX idx_assignments_device ON device_assignments(device_id);
CREATE INDEX idx_assignments_employee ON device_assignments(employee_id);
CREATE INDEX idx_assignments_officer ON device_assignments(issuing_officer_id);
CREATE INDEX idx_assignments_date ON device_assignments(issued_date);
CREATE INDEX idx_assignments_active ON device_assignments(is_active);
```

### 6. DeviceReturns

Device return records.

```sql
CREATE TABLE device_returns (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    assignment_id UUID NOT NULL REFERENCES device_assignments(id),
    return_date DATE NOT NULL,
    return_time TIME NOT NULL,
    condition_after VARCHAR(50) NOT NULL,
    receiving_officer_id UUID REFERENCES users(id),
    remarks TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_returns_assignment ON device_returns(assignment_id);
CREATE INDEX idx_returns_officer ON device_returns(receiving_officer_id);
CREATE INDEX idx_returns_date ON device_returns(return_date);
```

### 7. DeviceConditions

Device condition change history.

```sql
CREATE TABLE device_conditions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    device_id UUID NOT NULL REFERENCES devices(id),
    condition VARCHAR(50) NOT NULL,
    notes TEXT,
    changed_by_id UUID REFERENCES users(id),
    changed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_conditions_device ON device_conditions(device_id);
CREATE INDEX idx_conditions_date ON device_conditions(changed_at);
```

### 8. MaintenanceRecords

Device maintenance records.

```sql
CREATE TABLE maintenance_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    device_id UUID NOT NULL REFERENCES devices(id),
    type VARCHAR(50) NOT NULL CHECK (type IN ('preventive', 'corrective', 'upgrade', 'inspection')),
    description TEXT NOT NULL,
    start_date DATE,
    end_date DATE,
    cost DECIMAL(12, 2),
    technician VARCHAR(255),
    status VARCHAR(50) DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'in_progress', 'completed', 'cancelled')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_maintenance_device ON maintenance_records(device_id);
CREATE INDEX idx_maintenance_status ON maintenance_records(status);
CREATE INDEX idx_maintenance_date ON maintenance_records(start_date);
```

### 9. AuditLogs

System audit trail for all actions.

```sql
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    action VARCHAR(50) NOT NULL,
    entity_type VARCHAR(50) NOT NULL,
    entity_id UUID,
    old_value JSONB,
    new_value JSONB,
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_audit_user ON audit_logs(user_id);
CREATE INDEX idx_audit_entity ON audit_logs(entity_type, entity_id);
CREATE INDEX idx_audit_action ON audit_logs(action);
CREATE INDEX idx_audit_date ON audit_logs(created_at);
```

## Database Triggers

### Updated At Trigger

```sql
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply to all tables with updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_departments_updated_at BEFORE UPDATE ON departments
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_employees_updated_at BEFORE UPDATE ON employees
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_devices_updated_at BEFORE UPDATE ON devices
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_assignments_updated_at BEFORE UPDATE ON device_assignments
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

### Status Change Trigger

```sql
CREATE OR REPLACE FUNCTION log_device_status_change()
RETURNS TRIGGER AS $$
BEGIN
    IF OLD.status IS DISTINCT FROM NEW.status THEN
        INSERT INTO device_conditions (device_id, condition, notes, changed_by_id)
        VALUES (NEW.id, NEW.status, 'Status changed from ' || OLD.status || ' to ' || NEW.status, NEW.id);
    END IF;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER log_device_status BEFORE UPDATE ON devices
    FOR EACH ROW EXECUTE FUNCTION log_device_status_change();
```

## Views

### Dashboard Summary View

```sql
CREATE VIEW dashboard_summary AS
SELECT 
    (SELECT COUNT(*) FROM devices) as total_devices,
    (SELECT COUNT(*) FROM devices WHERE status = 'assigned') as assigned_devices,
    (SELECT COUNT(*) FROM devices WHERE status = 'available') as available_devices,
    (SELECT COUNT(*) FROM devices WHERE status = 'under_maintenance') as maintenance_devices,
    (SELECT COUNT(*) FROM devices WHERE status IN ('lost', 'damaged', 'retired')) as problematic_devices,
    (SELECT COUNT(*) FROM device_assignments WHERE is_active = true) as active_assignments;
```

### Department Asset View

```sql
CREATE VIEW department_assets AS
SELECT 
    d.id as department_id,
    d.name as department_name,
    d.code as department_code,
    COUNT(dev.id) as total_devices,
    COUNT(dev.id) FILTER (WHERE dev.status = 'assigned') as assigned_devices,
    COUNT(dev.id) FILTER (WHERE dev.status = 'available') as available_devices,
    SUM(dev.purchase_cost) as total_value
FROM departments d
LEFT JOIN devices dev ON d.id = dev.department_id
GROUP BY d.id, d.name, d.code;
```

### Employee Assignment View

```sql
CREATE VIEW employee_assignments AS
SELECT 
    e.id as employee_id,
    e.employee_id,
    e.full_name,
    e.job_title,
    d.name as department_name,
    COUNT(da.id) FILTER (WHERE da.is_active = true) as active_assignments,
    ARRAY_AGG(dev.name) FILTER (WHERE da.is_active = true) as assigned_devices
FROM employees e
LEFT JOIN departments d ON e.department_id = d.id
LEFT JOIN device_assignments da ON e.id = da.employee_id
LEFT JOIN devices dev ON da.device_id = dev.id
GROUP BY e.id, e.employee_id, e.full_name, e.job_title, d.name;
```

## Data Seeding

### Initial Admin User

```sql
INSERT INTO users (email, password_hash, role) 
VALUES ('admin@company.com', '$2b$10$hashed_password', 'admin');
```

### Sample Departments

```sql
INSERT INTO departments (code, name, description) VALUES
('IT', 'Information Technology', 'IT infrastructure and support'),
('HR', 'Human Resources', 'Personnel management'),
('FIN', 'Finance', 'Financial operations'),
('OPS', 'Operations', 'Business operations'),
('MKT', 'Marketing', 'Marketing and communications');
```

## Index Optimization Strategy

### High-Query Columns

- `devices.status` - Frequently filtered
- `devices.type` - Dashboard grouping
- `device_assignments.is_active` - Active assignment checks
- `audit_logs.created_at` - Audit trail queries
- `devices.warranty_expiry_date` - Warranty alerts

### Composite Indexes

```sql
CREATE INDEX idx_devices_status_type ON devices(status, type);
CREATE INDEX idx_assignments_employee_active ON device_assignments(employee_id, is_active);
CREATE INDEX idx_audit_user_date ON audit_logs(user_id, created_at DESC);
```

## Backup Strategy

### Backup Commands

```bash
# Full backup
pg_dump -h localhost -U postgres -d asset_tracking -f backup_$(date +%Y%m%d).sql

# Schema only
pg_dump -h localhost -U postgres -d asset_tracking --schema-only -f schema.sql

# Data only
pg_dump -h localhost -U postgres -d asset_tracking --data-only -f data.sql
```

### Restore Commands

```bash
# Restore from backup
psql -h localhost -U postgres -d asset_tracking -f backup_20240101.sql
```

## Migration Strategy

Using a migration tool (Prisma Migrate or similar):

1. All schema changes go through migration files
2. Migrations are version-controlled
3. Each migration includes up and down scripts
4. Test migrations on staging before production
5. Keep migrations reversible when possible
