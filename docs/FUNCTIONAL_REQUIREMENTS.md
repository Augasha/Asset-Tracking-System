# Functional Requirements

## 1. Dashboard Module

### FR-1.1: Overview Statistics
- **Description**: Display real-time statistics on the main dashboard
- **Requirements**:
  - Show total number of devices in inventory
  - Show number of devices currently assigned to employees
  - Show number of available devices
  - Show number of devices under maintenance
  - Show number of lost, damaged, or retired devices
  - Show number of active assignments
  - Statistics must update in real-time or near real-time
- **Priority**: High
- **User Roles**: All

### FR-1.2: Recent Activities
- **Description**: Display recent system activities on dashboard
- **Requirements**:
  - Show last 10-20 activities
  - Activities include: device assignments, returns, status changes, new device additions
  - Display timestamp, user who performed action, and brief description
  - Click to view full details
- **Priority**: Medium
- **User Roles**: All

### FR-1.3: Summary Charts
- **Description**: Visual charts for data visualization
- **Requirements**:
  - Pie chart showing devices by type (laptop, desktop, monitor, etc.)
  - Bar chart showing devices by department
  - Line chart showing assignment trends over time (last 6 months)
  - Charts must be interactive (click to drill down)
- **Priority**: Medium
- **User Roles**: All

### FR-1.4: Quick Actions
- **Description**: Quick access to common actions
- **Requirements**:
  - Quick add device button
  - Quick assign device button
  - Quick return device button
  - Quick report generation
- **Priority**: Low
- **User Roles**: Admin, IT Officer

---

## 2. Device Management Module

### FR-2.1: Add Device
- **Description**: Add new device to inventory
- **Requirements**:
  - Capture all required fields: Asset ID, Device Name, Type, Brand, Model, Serial Number
  - Capture optional fields: Purchase Date, Cost, Warranty Expiry, Location
  - Upload device image (max 5MB, supported formats: JPG, PNG)
  - Upload supporting documents (PDF, max 10MB)
  - Validate Asset ID uniqueness
  - Validate Serial Number uniqueness (if provided)
  - Auto-generate Asset ID if not provided
  - Set default status to "available"
  - Set default condition to "new"
- **Priority**: High
- **User Roles**: Admin, IT Officer

### FR-2.2: View Device Details
- **Description**: View comprehensive device information
- **Requirements**:
  - Display all device information
  - Show current assignment (if any)
  - Show complete condition history
  - Show maintenance records
  - Show audit trail for this device
  - Display device image
  - Show QR code and barcode for asset identification
  - Download QR/barcode as image
- **Priority**: High
- **User Roles**: All

### FR-2.3: Edit Device
- **Description**: Update device information
- **Requirements**:
  - Edit all device fields except Asset ID
  - Upload new image or document
  - Track changes in audit log
  - Require confirmation for critical changes (status, condition)
- **Priority**: High
- **User Roles**: Admin, IT Officer

### FR-2.4: Delete Device
- **Description**: Remove device from inventory
- **Requirements**:
  - Prevent deletion if device is currently assigned
  - Require confirmation with reason
  - Soft delete (mark as deleted, keep in database)
  - Log deletion in audit trail
- **Priority**: High
- **User Roles**: Admin

### FR-2.5: Search Devices
- **Description**: Search and filter devices
- **Requirements**:
  - Search by Asset ID
  - Search by Serial Number
  - Search by Device Name
  - Filter by Device Type
  - Filter by Status
  - Filter by Condition
  - Filter by Department
  - Filter by Purchase Date range
  - Filter by Warranty Expiry range
  - Combine multiple filters
  - Export filtered results
- **Priority**: High
- **User Roles**: All

### FR-2.6: Device List View
- **Description**: Display devices in tabular/list format
- **Requirements**:
  - Paginated list (configurable page size)
  - Sortable columns
  - Quick actions per row (view, edit, assign)
  - Bulk actions (export, update status)
  - Show key information in list view
- **Priority**: High
- **User Roles**: All

### FR-2.7: QR/Barcode Generation
- **Description**: Generate QR codes and barcodes for devices
- **Requirements**:
  - Generate QR code containing device ID and URL
  - Generate barcode containing Asset ID
  - Download as PNG image
  - Print-friendly format
  - Batch generation for multiple devices
- **Priority**: Medium
- **User Roles**: Admin, IT Officer

---

## 3. Employee Management Module

### FR-3.1: Add Employee
- **Description**: Add new employee to system
- **Requirements**:
  - Capture: Employee ID, Full Name, Department, Job Title, Email, Phone
  - Validate Employee ID uniqueness
  - Link to system user account (optional)
  - Set default status to active
- **Priority**: High
- **User Roles**: Admin, IT Officer

### FR-3.2: View Employee Details
- **Description**: View comprehensive employee information
- **Requirements**:
  - Display all employee information
  - Show current device assignments
  - Show assignment history
  - Show department information
  - Show linked user account (if any)
- **Priority**: High
- **User Roles**: All

### FR-3.3: Edit Employee
- **Description**: Update employee information
- **Requirements**:
  - Edit all employee fields except Employee ID
  - Track changes in audit log
  - Update department assignments
- **Priority**: High
- **User Roles**: Admin, IT Officer

### FR-3.4: Delete Employee
- **Description**: Remove employee from system
- **Requirements**:
  - Prevent deletion if employee has active assignments
  - Require confirmation
  - Soft delete with audit log
  - Option to transfer assignments to another employee
- **Priority**: High
- **User Roles**: Admin

### FR-3.5: Search Employees
- **Description**: Search and filter employees
- **Requirements**:
  - Search by Employee ID
  - Search by Full Name
  - Search by Email
  - Filter by Department
  - Filter by Job Title
  - Filter by assignment status
  - Combine multiple filters
- **Priority**: High
- **User Roles**: All

### FR-3.6: Employee List View
- **Description**: Display employees in tabular format
- **Requirements**:
  - Paginated list
  - Sortable columns
  - Quick actions per row
  - Show assignment count
  - Bulk actions
- **Priority**: High
- **User Roles**: All

---

## 4. Department Management Module

### FR-4.1: Add Department
- **Description**: Create new department
- **Requirements**:
  - Capture: Department Code, Name, Description
  - Validate Code uniqueness
  - Assign department manager (optional)
- **Priority**: High
- **User Roles**: Admin

### FR-4.2: View Department Details
- **Description**: View department information and assets
- **Requirements**:
  - Display department information
  - Show all devices assigned to department
  - Show all employees in department
  - Show asset summary statistics
  - Show department manager
- **Priority**: High
- **User Roles**: All

### FR-4.3: Edit Department
- **Description**: Update department information
- **Requirements**:
  - Edit all fields except Code
  - Update department manager
  - Track changes in audit log
- **Priority**: High
- **User Roles**: Admin

### FR-4.4: Delete Department
- **Description**: Remove department from system
- **Requirements**:
  - Prevent deletion if department has devices or employees
  - Require confirmation
  - Soft delete with audit log
  - Option to reassign devices and employees
- **Priority**: High
- **User Roles**: Admin

### FR-4.5: Department Asset Report
- **Description**: Generate department-specific asset report
- **Requirements**:
  - List all devices in department
  - Show device status breakdown
  - Show total asset value
  - Export to PDF/Excel
- **Priority**: Medium
- **User Roles**: All

---

## 5. Asset Assignment Module

### FR-5.1: Assign Device
- **Description**: Assign device to employee
- **Requirements**:
  - Select device from available devices
  - Select employee
  - Record condition before assignment
  - Record date and time of assignment
  - Set expected return date (optional)
  - Add notes (optional)
  - Auto-record issuing officer
  - Prevent duplicate assignment of same device
  - Update device status to "assigned"
  - Send notification to employee
- **Priority**: High
- **User Roles**: Admin, IT Officer

### FR-5.2: View Assignment Details
- **Description**: View comprehensive assignment information
- **Requirements**:
  - Display assignment details
  - Show device information
  - Show employee information
  - Show condition before assignment
  - Show return record (if returned)
  - Show assignment history
- **Priority**: High
- **User Roles**: All

### FR-5.3: Edit Assignment
- **Description**: Update assignment details
- **Requirements**:
  - Update expected return date
  - Update notes
  - Cannot change device or employee (must create new assignment)
  - Track changes in audit log
- **Priority**: Medium
- **User Roles**: Admin, IT Officer

### FR-5.4: Search Assignments
- **Description**: Search and filter assignments
- **Requirements**:
  - Search by Device ID
  - Search by Employee Name
  - Filter by Department
  - Filter by status (active, returned)
  - Filter by date range
  - Filter by issuing officer
  - Combine multiple filters
- **Priority**: High
- **User Roles**: All

### FR-5.5: Assignment List View
- **Description**: Display assignments in tabular format
- **Requirements**:
  - Paginated list
  - Sortable columns
  - Quick actions per row (view, return)
  - Color-coded status indicators
  - Show overdue assignments
- **Priority**: High
- **User Roles**: All

### FR-5.6: Bulk Assignment
- **Description**: Assign multiple devices at once
- **Requirements**:
  - Select multiple devices
  - Assign to single employee
  - Record condition for each device
  - Generate individual assignment records
- **Priority**: Low
- **User Roles**: Admin, IT Officer

---

## 6. Device Return Module

### FR-6.1: Return Device
- **Description**: Record device return
- **Requirements**:
  - Select active assignment
  - Record return date and time
  - Record condition after return
  - Add remarks (optional)
  - Auto-record receiving officer
  - Update device status to "available" or based on condition
  - Update device condition
  - Send notification to issuing officer
  - Add to condition history
- **Priority**: High
- **User Roles**: Admin, IT Officer

### FR-6.2: View Return Details
- **Description**: View return record details
- **Requirements**:
  - Display return information
  - Show original assignment details
  - Show condition comparison (before/after)
  - Show receiving officer
  - Link to device and employee
- **Priority**: High
- **User Roles**: All

### FR-6.3: Search Returns
- **Description**: Search and filter return records
- **Requirements**:
  - Search by Device ID
  - Search by Employee Name
  - Filter by date range
  - Filter by condition after return
  - Filter by receiving officer
  - Combine multiple filters
- **Priority**: High
- **User Roles**: All

### FR-6.4: Return List View
- **Description**: Display returns in tabular format
- **Requirements**:
  - Paginated list
  - Sortable columns
  - Quick actions per row
  - Show condition change indicators
- **Priority**: High
- **User Roles**: All

---

## 7. Device Condition Tracking Module

### FR-7.1: Record Condition Change
- **Description**: Update device condition
- **Requirements**:
  - Select new condition from predefined list
  - Add notes explaining change
  - Auto-record who made change
  - Auto-record timestamp
  - Add to condition history
  - Update device current condition
  - Send notification if condition degraded
- **Priority**: High
- **User Roles**: Admin, IT Officer

### FR-7.2: View Condition History
- **Description**: View complete condition history for device
- **Requirements**:
  - Chronological list of condition changes
  - Show who made change and when
  - Show notes for each change
  - Visual timeline view
  - Export history
- **Priority**: High
- **User Roles**: All

### FR-7.3: Condition Values
- **Description**: Predefined condition values
- **Requirements**:
  - New
  - Excellent
  - Good
  - Fair
  - Damaged
  - Under Repair
  - Lost
  - Retired
  - Cannot add custom conditions (admin-configurable in future)
- **Priority**: High
- **User Roles**: All

### FR-7.4: Condition Alerts
- **Description**: Alerts for condition changes
- **Requirements**:
  - Alert when condition changes to "Damaged"
  - Alert when condition changes to "Lost"
  - Alert when condition changes to "Under Repair"
  - Send to IT officers and department managers
- **Priority**: Medium
- **User Roles**: Admin, IT Officer, Dept Manager

---

## 8. Audit Trail Module

### FR-8.1: Automatic Logging
- **Description**: Log all system actions automatically
- **Requirements**:
  - Log all CRUD operations
  - Log authentication events
  - Log authorization failures
  - Record user who performed action
  - Record timestamp
  - Record IP address
  - Record user agent
  - Record old and new values for updates
- **Priority**: High
- **User Roles**: System (automatic)

### FR-8.2: View Audit Logs
- **Description**: View audit trail
- **Requirements**:
  - Filter by user
  - Filter by action type
  - Filter by entity type
  - Filter by date range
  - Search by entity ID
  - Paginated list
  - Export logs
- **Priority**: High
- **User Roles**: Admin, IT Officer

### FR-8.3: Audit Log Details
- **Description**: View detailed audit log entry
- **Requirements**:
  - Show all log information
  - Show old and new values in diff format
  - Show user information
  - Link to affected entity
- **Priority**: High
- **User Roles**: Admin, IT Officer

### FR-8.4: Log Retention
- **Description**: Manage audit log retention
- **Requirements**:
  - Keep logs for minimum 1 year
  - Archive old logs
  - Configurable retention period
- **Priority**: Medium
- **User Roles**: Admin

---

## 9. Search and Filtering Module

### FR-9.1: Global Search
- **Description**: Search across all entities
- **Requirements**:
  - Single search box
  - Search devices, employees, assignments simultaneously
  - Display results by entity type
  - Highlight matching terms
  - Quick access to full details
- **Priority**: High
- **User Roles**: All

### FR-9.2: Advanced Search
- **Description**: Advanced search with multiple criteria
- **Requirements**:
  - Build complex queries
  - Combine multiple filters
  - Save search queries
  - Load saved queries
  - Share saved queries
- **Priority**: Medium
- **User Roles**: All

### FR-9.3: Search Results
- **Description**: Display search results
- **Requirements**:
  - Show relevant information
  - Sort by relevance
  - Filter results
  - Export results
  - Pagination
- **Priority**: High
- **User Roles**: All

---

## 10. Reports Module

### FR-10.1: Department Assets Report
- **Description**: Report of assets by department
- **Requirements**:
  - List all devices per department
  - Show status breakdown
  - Show total value
  - Show device types
  - Export to PDF
  - Export to Excel
  - Include charts
- **Priority**: High
- **User Roles**: All

### FR-10.2: Employee Assignments Report
- **Description**: Report of devices assigned to employees
- **Requirements**:
  - List all assignments
  - Filter by employee or department
  - Show assignment duration
  - Show device information
  - Export to PDF/Excel
- **Priority**: High
- **User Roles**: All

### FR-10.3: Available Assets Report
- **Description**: Report of available devices
- **Requirements**:
  - List all available devices
  - Filter by device type
  - Show location
  - Show condition
  - Export to PDF/Excel
- **Priority**: High
- **User Roles**: All

### FR-10.4: Damaged Assets Report
- **Description**: Report of damaged devices
- **Requirements**:
  - List all damaged devices
  - Show damage details
  - Show repair status
  - Export to PDF/Excel
- **Priority**: High
- **User Roles**: All

### FR-10.5: Lost Assets Report
- **Description**: Report of lost devices
- **Requirements**:
  - List all lost devices
  - Show when lost
  - Show last known location
  - Show assigned employee at time of loss
  - Export to PDF/Excel
- **Priority**: High
- **User Roles**: All

### FR-10.6: Assignment History Report
- **Description**: Report of all assignments
- **Requirements**:
  - List all assignments
  - Filter by date range
  - Show assignment and return details
  - Export to PDF/Excel
- **Priority**: High
- **User Roles**: All

### FR-10.7: Device Condition Report
- **Description**: Report of device conditions
- **Requirements**:
  - List devices by condition
  - Show condition history
  - Filter by condition type
  - Export to PDF/Excel
- **Priority**: High
- **User Roles**: All

### FR-10.8: Asset Utilization Report
- **Description**: Report of asset utilization
- **Requirements**:
  - Show utilization rates
  - Show idle devices
  - Show over-utilized devices
  - Filter by date range
  - Include charts
  - Export to PDF/Excel
- **Priority**: Medium
- **User Roles**: Admin, IT Officer

### FR-10.9: Custom Report Builder
- **Description**: Build custom reports
- **Requirements**:
  - Select data sources
  - Define filters
  - Select fields to display
  - Add calculations
  - Save report templates
  - Schedule report generation
- **Priority**: Low
- **User Roles**: Admin, IT Officer

---

## 11. Notifications Module

### FR-11.1: Return Reminders
- **Description**: Remind about device returns
- **Requirements**:
  - Send reminder 7 days before due date
  - Send reminder 3 days before due date
  - Send reminder on due date
  - Send to assigned employee
  - Send to department manager
  - Escalate if overdue
- **Priority**: High
- **User Roles**: All (recipients)

### FR-11.2: Warranty Expiry Alerts
- **Description**: Alert about warranty expiry
- **Requirements**:
  - Send alert 30 days before expiry
  - Send alert 7 days before expiry
  - Send alert on expiry date
  - Send to IT officers
  - Include device details
- **Priority**: High
- **User Roles**: Admin, IT Officer

### FR-11.3: Maintenance Due Notifications
- **Description**: Notify about maintenance schedules
- **Requirements**:
  - Send notification when maintenance is due
  - Send to assigned technician
  - Send to IT officer
  - Include maintenance details
- **Priority**: Medium
- **User Roles**: Admin, IT Officer

### FR-11.4: Lost/Damaged Device Alerts
- **Description**: Alert about lost or damaged devices
- **Requirements**:
  - Immediate alert when device marked as lost/damaged
  - Send to IT officers
  - Send to department manager
  - Send to admin
  - Include device details and last known location
- **Priority**: High
- **User Roles**: Admin, IT Officer, Dept Manager

### FR-11.5: Notification Center
- **Description**: Centralized notification management
- **Requirements**:
  - Display all notifications
  - Mark as read/unread
  - Filter by type
  - Filter by date
  - Notification preferences
  - Email notifications
  - SMS notifications (optional)
- **Priority**: Medium
- **User Roles**: All

---

## 12. Authentication and Authorization Module

### FR-12.1: User Registration
- **Description**: Register new system users
- **Requirements**:
  - Capture email and password
  - Validate email format
  - Enforce password complexity (min 8 chars, uppercase, lowercase, number, special)
  - Hash password before storage
  - Assign role
  - Link to employee (optional)
  - Send confirmation email
- **Priority**: High
- **User Roles**: Admin

### FR-12.2: User Login
- **Description**: Authenticate users
- **Requirements**:
  - Email and password authentication
  - JWT token generation
  - Refresh token mechanism
  - Session management
  - Remember me option
  - Login attempt logging
  - Account lockout after failed attempts (5 attempts)
- **Priority**: High
- **User Roles**: All

### FR-12.3: Password Reset
- **Description**: Reset forgotten passwords
- **Requirements**:
  - Send reset link via email
  - Link expires after 1 hour
  - Set new password via link
  - Invalidate old tokens
- **Priority**: High
- **User Roles**: All

### FR-12.4: Role-Based Access Control
- **Description**: Control access based on user roles
- **Requirements**:
  - Define permissions per role
  - Enforce permissions at route level
  - Enforce permissions at action level
  - Admin: Full access
  - IT Officer: Device management, assignments, reports
  - Department Manager: View department assets, approve requests
  - Employee: View assigned devices, submit requests
- **Priority**: High
- **User Roles**: System

### FR-12.5: User Profile Management
- **Description**: Manage user profiles
- **Requirements**:
  - View profile
  - Update profile information
  - Change password
  - View login history
  - Manage notification preferences
- **Priority**: Medium
- **User Roles**: All

---

## 13. System Administration Module

### FR-13.1: User Management
- **Description**: Manage system users
- **Requirements**:
  - Create users
  - Edit users
  - Delete users
  - Assign roles
  - Activate/deactivate users
  - View user activity
- **Priority**: High
- **User Roles**: Admin

### FR-13.2: System Configuration
- **Description**: Configure system settings
- **Requirements**:
  - Configure company name and logo
  - Configure email settings
  - Configure notification preferences
  - Configure data retention policies
  - Configure backup settings
- **Priority**: Medium
- **User Roles**: Admin

### FR-13.3: Data Export/Import
- **Description**: Export and import system data
- **Requirements**:
  - Export all data to JSON/CSV
  - Import data from JSON/CSV
  - Validate imported data
  - Preview before import
  - Rollback on error
- **Priority**: Medium
- **User Roles**: Admin

### FR-13.4: System Health Monitoring
- **Description**: Monitor system health
- **Requirements**:
  - Display database status
  - Display server status
  - Display storage usage
  - Display active users
  - Display error logs
  - Performance metrics
- **Priority**: Low
- **User Roles**: Admin

---

## 14. Non-Functional Requirements

### NFR-1: Performance
- Page load time < 2 seconds
- API response time < 500ms for most operations
- Support 100+ concurrent users
- Handle 10,000+ device records

### NFR-2: Security
- All data encrypted at rest
- All communications encrypted (TLS 1.3)
- Regular security audits
- Compliance with data protection regulations

### NFR-3: Availability
- 99.9% uptime
- Automated backups
- Disaster recovery plan
- Graceful degradation

### NFR-4: Scalability
- Horizontal scaling capability
- Database read replicas
- CDN for static assets
- Caching layer

### NFR-5: Usability
- Intuitive user interface
- Mobile-responsive design
- Accessible (WCAG 2.1 AA)
- Multi-language support (future)

### NFR-6: Maintainability
- Clean code architecture
- Comprehensive documentation
- Automated testing
- Continuous integration/deployment

### NFR-7: Compatibility
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- No IE support
