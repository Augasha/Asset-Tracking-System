# User Workflows

## 1. Device Lifecycle Workflow

### 1.1 Add New Device to Inventory

**Actors**: IT Officer, Admin

**Preconditions**:
- User is logged in with appropriate permissions
- Device is physically available for registration

**Steps**:
1. Navigate to Devices module
2. Click "Add Device" button
3. Enter device information:
   - Asset ID (auto-generated or manual)
   - Device Name
   - Device Type (dropdown selection)
   - Brand
   - Model
   - Serial Number
   - Purchase Date
   - Purchase Cost
   - Warranty Expiry Date
   - Location
   - Department (optional)
4. Upload device image (optional)
5. Upload supporting documents (optional)
6. Click "Save"
7. System validates:
   - Asset ID uniqueness
   - Serial Number uniqueness
   - Required fields
8. System creates device record
9. System generates QR code and barcode
10. System logs action in audit trail
11. Display success message with device details
12. Option to print QR/barcode label

**Postconditions**:
- Device is added to inventory with status "available"
- Device is visible in device list
- QR/barcode available for printing

**Alternative Paths**:
- If Asset ID exists: Error message, suggest alternative
- If Serial Number exists: Warning message, allow override
- If validation fails: Highlight errors, allow correction

---

### 1.2 Assign Device to Employee

**Actors**: IT Officer, Admin

**Preconditions**:
- User is logged in with appropriate permissions
- Device is available (not assigned)
- Employee exists in system

**Steps**:
1. Navigate to Assignments module
2. Click "New Assignment" button
3. Select device from available devices dropdown
4. Select employee from dropdown
5. Review device information
6. Review employee information
7. Record condition before assignment (dropdown selection)
8. Enter expected return date (optional)
9. Add notes (optional)
10. Click "Assign"
11. System validates:
   - Device availability
   - Employee validity
   - Required fields
12. System creates assignment record
13. System updates device status to "assigned"
14. System logs action inaudit trail
15. System sends notification to employee
16. Display success message with assignment details
17. Option to print assignment receipt

**Postconditions**:
- Device is marked as assigned
- Assignment record is created
- Employee receives notification
- Device cannot be assigned to another employee

**Alternative Paths**:
- If device not available: Error message, show current assignment
- If employee not found: Error message, suggest creating employee
- If validation fails: Highlight errors

---

### 1.3 Return Device from Employee

**Actors**: IT Officer, Admin

**Preconditions**:
- User is logged in with appropriate permissions
- Device is currently assigned
- Assignment record exists

**Steps**:
1. Navigate to Assignments module
2. Find active assignment (search or filter)
3. Click "Return" button on assignment
4. Review assignment details
5. Review device information
6. Review employee information
7. Record return date (default: today)
8. Record return time (default: now)
9. Record condition after return (dropdown selection)
10. Add remarks (optional)
11. Click "Return Device"
12. System validates:
   - Assignment validity
   - Required fields
13. System creates return record
14. System updates assignment status to inactive
15. System updates device status to "available" (or based on condition)
16. System updates device condition
17. System adds to condition history
18. System logs action in audit trail
19. System sends notification to issuing officer
20. Display success message with return details

**Postconditions**:
- Device is marked as available
- Assignment is closed
- Return record is created
- Device condition is updated
- Condition history is updated

**Alternative Paths**:
- If device condition is damaged: Prompt to create maintenance record
- If validation fails: Highlight errors

---

### 1.4 Update Device Condition

**Actors**: IT Officer, Admin

**Preconditions**:
- User is logged in with appropriate permissions
- Device exists in system

**Steps**:
1. Navigate to Devices module
2. Search for device
3. Click on device to view details
4. Click "Update Condition" button
5. Select new condition from dropdown
6. Add notes explaining condition change
7. Click "Update"
8. System validates:
   - Condition validity
   - Notes presence (if condition is degraded)
9. System updates device condition
10. System adds to condition history
11. System logs action in audit trail
12. If condition degraded, send alert to IT officers and managers
13. Display success message

**Postconditions**:
- Device condition is updated
- Condition history includes new entry
- Relevant notifications sent if condition degraded

**Alternative Paths**:
- If condition is "lost" or "damaged": Prompt for additional details
- If validation fails: Highlight errors

---

### 1.5 Retire Device

**Actors**: Admin

**Preconditions**:
- User is logged in as Admin
- Device is not currently assigned
- Device exists in system

**Steps**:
1. Navigate to Devices module
2. Search for device
3. Click on device to view details
4. Click "Retire Device" button
5. Review device information
6. Enter retirement reason
7. Enter retirement date (default: today)
8. Click "Confirm Retirement"
9. System validates:
   - Device not assigned
   - Required fields
10. System updates device status to "retired"
11. System updates device condition to "retired"
12. System adds to condition history
13. System logs action in audit trail
14. Display success message

**Postconditions**:
- Device is marked as retired
- Device cannot be assigned
- Device appears in retired assets report

**Alternative Paths**:
- If device is assigned: Error message, require return first
- If validation fails: Highlight errors

---

## 2. Employee Management Workflow

### 2.1 Add New Employee

**Actors**: IT Officer, Admin

**Preconditions**:
- User is logged in with appropriate permissions
- Department exists (if assigning to department)

**Steps**:
1. Navigate to Employees module
2. Click "Add Employee" button
3. Enter employee information:
   - Employee ID
   - Full Name
   - Department (dropdown selection)
   - Job Title
   - Email Address
   - Phone Number
4. Option to create linked user account
5. Click "Save"
6. System validates:
   - Employee ID uniqueness
   - Email format
   - Required fields
7. System creates employee record
8. If selected, creates linked user account
9. System logs action in audit trail
10. Display success message with employee details

**Postconditions**:
- Employee is added to system
- Employee appears in employee list
- User account created (if selected)

**Alternative Paths**:
- If Employee ID exists: Error message, suggest alternative
- If email format invalid: Highlight error
- If validation fails: Highlight errors

---

### 2.2 View Employee Assignments

**Actors**: All Users

**Preconditions**:
- User is logged in
- Employee exists in system

**Steps**:
1. Navigate to Employees module
2. Search for employee
3. Click on employee to view details
4. View "Current Assignments" section
5. View "Assignment History" section
6. Click on assignment to view details
7. View device information
8. View assignment and return details

**Postconditions**:
- User can see all employee assignments
- User can access assignment details

**Alternative Paths**:
- If employee has no assignments: Display "No assignments" message

---

## 3. Department Management Workflow

### 3.1 Create Department

**Actors**: Admin

**Preconditions**:
- User is logged in as Admin

**Steps**:
1. Navigate to Departments module
2. Click "Add Department" button
3. Enter department information:
   - Department Code
   - Department Name
   - Description
   - Manager (optional, select from employees)
4. Click "Save"
5. System validates:
   - Department Code uniqueness
   - Required fields
6. System creates department record
7. System logs action in audit trail
8. Display success message

**Postconditions**:
- Department is created
- Department appears in department list
- Manager is assigned (if selected)

**Alternative Paths**:
- If Department Code exists: Error message, suggest alternative
- If validation fails: Highlight errors

---

### 3.2 Generate Department Asset Report

**Actors**: All Users

**Preconditions**:
- User is logged in
- Department exists

**Steps**:
1. Navigate to Departments module
2. Click on department to view details
3. Click "Generate Report" button
4. Select report format (PDF or Excel)
5. Click "Generate"
6. System compiles department asset data
7. System generates report
8. System downloads report to user's device
9. Display success message

**Postconditions**:
- Report is generated and downloaded
- Report contains all department assets

**Alternative Paths**:
- If department has no assets: Report shows empty data

---

## 4. Reporting Workflow

### 4.1 Generate Asset Assignment Report

**Actors**: All Users

**Preconditions**:
- User is logged in

**Steps**:
1. Navigate to Reports module
2. Select "Assignment History" report
3. Set filters (optional):
   - Date range
   - Department
   - Employee
   - Device type
4. Select output format (PDF or Excel)
5. Click "Generate Report"
6. System queries assignment data
7. System applies filters
8. System generates report
9. System downloads report
10. Display success message

**Postconditions**:
- Report is generated and downloaded
- Report contains filtered assignment data

**Alternative Paths**:
- If no data matches filters: Report shows empty data

---

### 4.2 Generate Damaged Assets Report

**Actors**: All Users

**Preconditions**:
- User is logged in

**Steps**:
1. Navigate to Reports module
2. Select "Damaged Assets" report
3. Select output format (PDF or Excel)
4. Click "Generate Report"
5. System queries damaged devices
6. System generates report
7. System downloads report
8. Display success message

**Postconditions**:
- Report is generated and downloaded
- Report contains all damaged devices

---

## 5. Maintenance Workflow

### 5.1 Schedule Maintenance

**Actors**: IT Officer, Admin

**Preconditions**:
- User is logged in with appropriate permissions
- Device exists in system

**Steps**:
1. Navigate to Devices module
2. Search for device
3. Click on device to view details
4. Click "Schedule Maintenance" button
5. Enter maintenance details:
   - Maintenance type (preventive, corrective, upgrade, inspection)
   - Description
   - Start date
   - End date (optional)
   - Estimated cost (optional)
   - Technician (optional)
6. Click "Schedule"
7. System validates:
   - Required fields
   - Date validity
8. System creates maintenance record
9. System updates device status to "under_maintenance"
10. System logs action in audit trail
11. System sends notification to technician (if specified)
12. Display success message

**Postconditions**:
- Maintenance record is created
- Device status updated
- Notification sent

**Alternative Paths**:
- If device is assigned: Warning message, confirm anyway
- If validation fails: Highlight errors

---

### 5.2 Complete Maintenance

**Actors**: IT Officer, Admin

**Preconditions**:
- User is logged in with appropriate permissions
- Maintenance record exists
- Maintenance is in progress

**Steps**:
1. Navigate to Maintenance module
2. Find maintenance record
3. Click on record to view details
4. Click "Complete Maintenance" button
5. Enter actual end date
6. Enter actual cost
7. Update description if needed
8. Click "Complete"
9. System validates:
   - Required fields
10. System updates maintenance status to "completed"
11. System updates device status to "available"
12. System logs action in audit trail
13. Display success message

**Postconditions**:
- Maintenance is marked complete
- Device is available for assignment

**Alternative Paths**:
- If validation fails: Highlight errors

---

## 6. Authentication Workflow

### 6.1 User Login

**Actors**: All Users

**Preconditions**:
- User has registered account
- User knows credentials

**Steps**:
1. Navigate to login page
2. Enter email address
3. Enter password
4. Click "Login"
5. System validates credentials
6. System generates JWT token
7. System generates refresh token
8. System stores tokens
9. System redirects to dashboard
10. System logs login event
11. Display welcome message

**Postconditions**:
- User is authenticated
- User has access to authorized features

**Alternative Paths**:
- If credentials invalid: Error message, allow retry
- If account locked: Error message, contact admin
- If account inactive: Error message, contact admin

---

### 6.2 Password Reset

**Actors**: All Users

**Preconditions**:
- User has registered account
- User has access to registered email

**Steps**:
1. Navigate to login page
2. Click "Forgot Password"
3. Enter email address
4. Click "Send Reset Link"
5. System validates email exists
6. System generates reset token
7. System sends reset email
8. Display success message
9. User checks email
10. User clicks reset link
11. System validates token (not expired)
12. User enters new password
13. User confirms new password
14. Click "Reset Password"
15. System validates password strength
16. System updates password
17. System invalidates all existing tokens
18. System logs password reset
19. Redirect to login page
20. Display success message

**Postconditions**:
- Password is reset
- All existing sessions are invalidated
- User can login with new password

**Alternative Paths**:
- If email not found: Error message (for security, may still show success)
- If token expired: Error message, request new link
- If passwords don't match: Error message, re-enter

---

## 7. Search Workflow

### 7.1 Global Search

**Actors**: All Users

**Preconditions**:
- User is logged in

**Steps**:
1. Navigate to global search box (top of page)
2. Enter search term
3. Press Enter or click search icon
4. System searches across:
   - Devices (Asset ID, Name, Serial Number)
   - Employees (Name, Employee ID, Email)
   - Assignments
5. System displays results grouped by entity type
6. User clicks on result to view details
7. System navigates to relevant page

**Postconditions**:
- User sees relevant search results
- User can access detailed information

**Alternative Paths**:
- If no results found: Display "No results found" message
- If too many results: Suggest refining search

---

## 8. Notification Workflow

### 8.1 Handle Return Reminder

**Actors**: Employee, Department Manager

**Preconditions**:
- User has device assignment
- Return date is approaching

**Steps**:
1. System generates return reminder (7 days before)
2. System sends notification to employee
3. System sends notification to department manager
4. User receives notification
5. User clicks notification
6. System navigates to assignment details
7. User reviews assignment
8. User initiates return process if ready

**Postconditions**:
- User is aware of upcoming return
- User can take appropriate action

**Alternative Paths**:
- If device already returned: No notification sent
- If return date extended: Update notification schedule

---

### 8.2 Handle Warranty Expiry Alert

**Actors**: IT Officer, Admin

**Preconditions**:
- Device warranty is expiring

**Steps**:
1. System generates warranty expiry alert (30 days before)
2. System sends notification to IT officers
3. System sends notification to Admin
4. User receives notification
5. User clicks notification
6. System navigates to device details
7. User reviews warranty information
8. User decides on renewal or replacement

**Postconditions**:
- IT staff is aware of warranty expiry
- Appropriate action can be taken

**Alternative Paths**:
- If device already retired: No notification sent
- If warranty extended: Update notification schedule

---

## 9. Audit Workflow

### 9.1 Review Audit Logs

**Actors**: Admin, IT Officer

**Preconditions**:
- User is logged in with appropriate permissions

**Steps**:
1. Navigate to Audit Logs module
2. Set filters (optional):
   - User
   - Action type
   - Entity type
   - Date range
3. Click "Apply Filters"
4. System displays filtered logs
5. User clicks on log entry
6. System displays detailed log information
7. System shows old and new values in diff format
8. User can export logs

**Postconditions**:
- User can review system activity
- User can investigate issues

**Alternative Paths**:
- If no logs match filters: Display "No logs found" message

---

## 10. Bulk Operations Workflow

### 10.1 Bulk Device Import

**Actors**: Admin, IT Officer

**Preconditions**:
- User is logged in with appropriate permissions
- User has prepared CSV file with device data

**Steps**:
1. Navigate to Devices module
2. Click "Import Devices" button
3. Upload CSV file
4. System validates file format
5. System previews data
6. User reviews preview
7. User maps columns if needed
8. Click "Import"
9. System validates each row
10. System imports valid records
11. System reports errors for invalid records
12. System logs import operation
13. Display import summary

**Postconditions**:
- Valid devices are imported
- Errors are reported for invalid records
- Audit log records import

**Alternative Paths**:
- If file format invalid: Error message, upload correct file
- If all records invalid: No devices imported, show all errors
