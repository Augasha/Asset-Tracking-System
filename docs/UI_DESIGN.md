# UI Design and Wireframes

## Design System

### Color Palette

**Primary Colors**
- Primary Blue: `#3B82F6` (Blue 500)
- Primary Dark: `#1E40AF` (Blue 800)
- Primary Light: `#93C5FD` (Blue 300)

**Secondary Colors**
- Success Green: `#10B981` (Emerald 500)
- Warning Orange: `#F59E0B` (Amber 500)
- Error Red: `#EF4444` (Red 500)
- Info Cyan: `#06B6D4` (Cyan 500)

**Neutral Colors**
- Background: `#F9FAFB` (Gray 50)
- Surface: `#FFFFFF` (White)
- Border: `#E5E7EB` (Gray 200)
- Text Primary: `#111827` (Gray 900)
- Text Secondary: `#6B7280` (Gray 500)
- Text Muted: `#9CA3AF` (Gray 400)

**Status Colors**
- Available: `#10B981` (Green)
- Assigned: `#3B82F6` (Blue)
- Under Maintenance: `#F59E0B` (Orange)
- Lost: `#EF4444` (Red)
- Damaged: `#DC2626` (Dark Red)
- Retired: `#6B7280` (Gray)

### Typography

**Font Family**
- Primary: Inter (system-ui fallback)
- Monospace: JetBrains Mono (for code/IDs)

**Font Sizes**
- Heading 1: 32px (2rem)
- Heading 2: 24px (1.5rem)
- Heading 3: 20px (1.25rem)
- Body Large: 16px (1rem)
- Body: 14px (0.875rem)
- Small: 12px (0.75rem)

**Font Weights**
- Regular: 400
- Medium: 500
- Semibold: 600
- Bold: 700

### Spacing

**Scale (4px base)**
- xs: 4px
- sm: 8px
- md: 16px
- lg: 24px
- xl: 32px
- 2xl: 48px
- 3xl: 64px

### Border Radius

- sm: 4px
- md: 8px
- lg: 12px
- xl: 16px
- full: 9999px

### Shadows

- sm: `0 1px 2px 0 rgba(0, 0, 0, 0.05)`
- md: `0 4px 6px -1px rgba(0, 0, 0, 0.1)`
- lg: `0 10px 15px -3px rgba(0, 0, 0, 0.1)`
- xl: `0 20px 25px -5px rgba(0, 0, 0, 0.1)`

---

## Layout Structure

### Main Layout

```
┌─────────────────────────────────────────────────────────┐
│  Header (Logo, Search, User Menu, Notifications)       │
├──────────┬──────────────────────────────────────────────┤
│          │                                              │
│  Sidebar  │              Main Content                  │
│          │                                              │
│  - Dash  │                                              │
│  - Devs  │                                              │
│  - Emps  │                                              │
│  - Depts │                                              │
│  - Asgn  │                                              │
│  - Maint │                                              │
│  - Rpts  │                                              │
│  - Audit │                                              │
│  - Admin │                                              │
│          │                                              │
└──────────┴──────────────────────────────────────────────┘
```

### Header

**Components:**
- Logo (left)
- Global search bar (center)
- Notification bell (right)
- User avatar dropdown (right)

**Height:** 64px
**Background:** White
**Border:** Bottom border (Gray 200)

### Sidebar

**Components:**
- Navigation menu with icons
- Collapsible (mobile)
- Active state highlighting

**Width:** 240px (expanded), 64px (collapsed)
**Background:** White
**Border:** Right border (Gray 200)

---

## Page Wireframes

### 1. Dashboard

```
┌─────────────────────────────────────────────────────────┐
│  Header                                                 │
├──────────┬──────────────────────────────────────────────┤
│          │  Quick Actions                                │
│  Sidebar  │  [Add Device] [Assign] [Return] [Report]    │
│          │                                               │
│          │  ┌────────────┬────────────┬────────────┐    │
│          │  │ Total      │ Assigned   │ Available  │    │
│          │  │ 150        │ 85         │ 45         │    │
│          │  └────────────┴────────────┴────────────┘    │
│          │                                               │
│          │  ┌────────────┬────────────┬────────────┐    │
│          │  │ Maint      │ Lost/Dmg   │ Retired    │    │
│          │  │ 12         │ 8          │ 5          │    │
│          │  └────────────┴────────────┴────────────┘    │
│          │                                               │
│          │  Charts Section                               │
│          │  ┌──────────────────────────────────────┐    │
│          │  │ Devices by Type (Pie Chart)          │    │
│          │  └──────────────────────────────────────┘    │
│          │  ┌──────────────────────────────────────┐    │
│          │  │ Devices by Department (Bar Chart)    │    │
│          │  └──────────────────────────────────────┘    │
│          │                                               │
│          │  Recent Activities                            │
│          │  ┌──────────────────────────────────────┐    │
│          │  │ • John assigned AST-001 to Jane      │    │
│          │  │ • Mike returned AST-045               │    │
│          │  │ • AST-023 marked as damaged          │    │
│          │  │ • New device added: AST-099          │    │
│          │  └──────────────────────────────────────┘    │
└──────────┴──────────────────────────────────────────────┘
```

### 2. Devices List

```
┌─────────────────────────────────────────────────────────┐
│  Header  [Devices]                                       │
├──────────┬──────────────────────────────────────────────┤
│          │  Filters: [Type ▼] [Status ▼] [Dept ▼]      │
│  Sidebar  │  Search: [Search by Asset ID, Name, Serial]  │
│          │  [Add Device] [Export]                        │
│          │                                               │
│          │  ┌────────────────────────────────────────┐   │
│          │  │ Asset ID │ Name │ Type │ Status │ Cond │   │
│          │  ├────────────────────────────────────────┤   │
│          │  │ AST-001  │ MacB │ Laptop│ Assigned│ Excel│   │
│          │  │ AST-002  │ Dell │ Desktop│ Avail │ New  │   │
│          │  │ AST-003  │ HP   │ Printer│ Maint │ Fair │   │
│          │  │ ...                                     │   │
│          │  └────────────────────────────────────────┘   │
│          │  Pagination: [< 1 2 3 4 5 >]                   │
└──────────┴──────────────────────────────────────────────┘
```

### 3. Device Details

```
┌─────────────────────────────────────────────────────────┐
│  Header  [Devices > AST-001]                             │
├──────────┬──────────────────────────────────────────────┤
│          │  ┌─────────────────┬──────────────────────┐  │
│  Sidebar  │  │ Device Image    │ Device Information   │  │
│          │  │                 │                      │  │
│          │  │   [Image]       │ Asset ID: AST-001    │  │
│          │  │                 │ Name: MacBook Pro    │  │
│          │  │ [QR] [Barcode] │ Type: Laptop         │  │
│          │  │                 │ Brand: Apple         │  │
│          │  │                 │ Model: 16" 2023      │  │
│          │  │                 │ Serial: SN123456    │  │
│          │  │                 │ Status: Assigned     │  │
│          │  │                 │ Condition: Excellent │  │
│          │  │                 │ Location: Bldg A     │  │
│          │  │                 │ Warranty: 2025-01-15 │  │
│          │  │                 │                      │  │
│          │  │                 │ [Edit] [Delete]      │  │
│          │  └─────────────────┴──────────────────────┘  │
│          │                                               │
│          │  Current Assignment                           │
│          │  ┌────────────────────────────────────────┐   │
│          │  │ Assigned to: Jane Doe                  │   │
│          │  │ Department: IT                          │   │
│          │  since: 2024-01-15                         │   │
│          │  Expected return: 2024-07-15              │   │
│          │  [View Details] [Return Device]            │   │
│          │  └────────────────────────────────────────┘   │
│          │                                               │
│          │  Condition History                            │
│          │  ┌────────────────────────────────────────┐   │
│          │  │ 2024-01-15: Excellent (Initial)         │   │
│          │  │ 2023-12-01: New (Added to inventory)    │   │
│          │  └────────────────────────────────────────┘   │
│          │                                               │
│          │  Maintenance Records                          │
│          │  ┌────────────────────────────────────────┐   │
│          │  │ No maintenance records                  │   │
│          │  └────────────────────────────────────────┘   │
└──────────┴──────────────────────────────────────────────┘
```

### 4. Add/Edit Device Form

```
┌─────────────────────────────────────────────────────────┐
│  Header  [Add Device]                                   │
├──────────┬──────────────────────────────────────────────┤
│          │                                               │
│  Sidebar  │  Device Information                          │
│          │  ┌────────────────────────────────────────┐   │
│          │  │ Asset ID: [AST-100] [Auto-generate]    │   │
│          │  │ Device Name: [________________]        │   │
│          │  │ Device Type: [Laptop ▼]               │   │
│          │  │ Brand: [Apple ▼]                      │   │
│          │  │ Model: [________________]              │   │
│          │  │ Serial Number: [________________]      │   │
│          │  └────────────────────────────────────────┘   │
│          │                                               │
│          │  Purchase Information                          │
│          │  ┌────────────────────────────────────────┐   │
│          │  │ Purchase Date: [2024-01-15]             │   │
│          │  │ Purchase Cost: [$_______.__]            │   │
│          │  │ Warranty Expiry: [2025-01-15]          │   │
│          │  └────────────────────────────────────────┘   │
│          │                                               │
│          │  Status & Location                            │
│          │  ┌────────────────────────────────────────┐   │
│          │  │ Status: [Available ▼]                 │   │
│          │  │ Condition: [New ▼]                    │   │
│          │  │ Location: [________________]           │   │
│          │  │ Department: [IT ▼]                    │   │
│          │  └────────────────────────────────────────┘   │
│          │                                               │
│          │  Attachments                                  │
│          │  ┌────────────────────────────────────────┐   │
│          │  │ Device Image: [Choose File]            │   │
│          │  │ Documents: [Choose File]               │   │
│          │  └────────────────────────────────────────┘   │
│          │                                               │
│          │  [Cancel] [Save Device]                      │
└──────────┴──────────────────────────────────────────────┘
```

### 5. Employees List

```
┌─────────────────────────────────────────────────────────┐
│  Header  [Employees]                                     │
├──────────┬──────────────────────────────────────────────┤
│          │  Filters: [Dept ▼] [Job Title ▼]             │
│  Sidebar  │  Search: [Search by Name, ID, Email]         │
│          │  [Add Employee] [Export]                       │
│          │                                               │
│          │  ┌────────────────────────────────────────┐   │
│          │  │ Emp ID │ Name │ Dept │ Title │ Assigns│   │
│          │  ├────────────────────────────────────────┤   │
│          │  │ EMP001 │ Jane │ IT   │ Eng   │ 2     │   │
│          │  │ EMP002 │ John │ HR   │ Mgr   │ 1     │   │
│          │  │ EMP003 │ Mike │ OPS  │ Spec  │ 0     │   │
│          │  │ ...                                     │   │
│          │  └────────────────────────────────────────┘   │
│          │  Pagination: [< 1 2 3 4 5 >]                   │
└──────────┴──────────────────────────────────────────────┘
```

### 6. Employee Details

```
┌─────────────────────────────────────────────────────────┐
│  Header  [Employees > Jane Doe]                          │
├──────────┬──────────────────────────────────────────────┤
│          │  ┌────────────────────────────────────────┐   │
│  Sidebar  │  │ Employee Information                   │   │
│          │  │ Employee ID: EMP001                   │   │
│          │  │ Full Name: Jane Doe                    │   │
│          │  │ Email: jane.doe@company.com           │   │
│          │  │ Phone: +1-555-0123                    │   │
│          │  │ Department: IT                         │   │
│          │  │ Job Title: Software Engineer           │   │
│          │  │ Status: Active                         │   │
│          │  │                                        │   │
│          │  │ [Edit] [Delete]                        │   │
│          │  └────────────────────────────────────────┘   │
│          │                                               │
│          │  Current Assignments (2)                       │
│          │  ┌────────────────────────────────────────┐   │
│          │  │ • MacBook Pro (AST-001)                │   │
│          │  │   Assigned: 2024-01-15                  │   │
│          │  │   Due: 2024-07-15                      │   │
│          │  │   Condition: Excellent                 │   │
│          │  │                                        │   │
│          │  │ • Monitor 27" (AST-045)                 │   │
│          │  │   Assigned: 2024-02-01                  │   │
│          │  │   Due: 2024-08-01                      │   │
│          │  │   Condition: Good                     │   │
│          │  └────────────────────────────────────────┘   │
│          │                                               │
│          │  Assignment History                            │
│          │  ┌────────────────────────────────────────┐   │
│          │  │ 2023-12-01: Returned AST-089 (Good)   │   │
│          │  │ 2023-06-15: Assigned AST-089           │   │
│          │  └────────────────────────────────────────┘   │
└──────────┴──────────────────────────────────────────────┘
```

### 7. Assignments List

```
┌─────────────────────────────────────────────────────────┐
│  Header  [Assignments]                                   │
├──────────┬──────────────────────────────────────────────┤
│          │  Filters: [Status ▼] [Dept ▼] [Date Range]   │
│  Sidebar  │  Search: [Search by Device, Employee]        │
│          │  [New Assignment] [Export]                      │
│          │                                               │
│          │  ┌────────────────────────────────────────┐   │
│          │  │ Device │ Employee │ Dept │ Date │ Status│   │
│          │  ├────────────────────────────────────────┤   │
│          │  │ AST-001│ Jane Doe │ IT   │01/15 │ Active│   │
│          │  │ AST-002│ John Smith│ HR  │02/01 │ Active│   │
│          │  │ AST-003│ Mike Brown│ OPS │01/20 │Return │   │
│          │  │ ...                                     │   │
│          │  └────────────────────────────────────────┘   │
│          │  Pagination: [< 1 2 3 4 5 >]                   │
└──────────┴──────────────────────────────────────────────┘
```

### 8. New Assignment Form

```
┌─────────────────────────────────────────────────────────┐
│  Header  [New Assignment]                                │
├──────────┬──────────────────────────────────────────────┤
│          │                                               │
│  Sidebar  │  Select Device                                │
│          │  ┌────────────────────────────────────────┐   │
│          │  │ Device: [AST-001 MacBook Pro ▼]        │   │
│          │  │ Type: Laptop                            │   │
│          │  │ Condition: Excellent                    │   │
│          │  └────────────────────────────────────────┘   │
│          │                                               │
│          │  Select Employee                               │
│          │  ┌────────────────────────────────────────┐   │
│          │  │ Employee: [Jane Doe ▼]                │   │
│          │  │ Department: IT                         │   │
│          │  │ Job Title: Software Engineer           │   │
│          │  │ Current Assignments: 1                 │   │
│          │  └────────────────────────────────────────┘   │
│          │                                               │
│          │  Assignment Details                            │
│          │  ┌────────────────────────────────────────┐   │
│          │  │ Condition Before: [Excellent ▼]        │   │
│          │  │ Issued Date: [2024-01-15]              │   │
│          │  │ Issued Time: [10:30 AM]               │   │
│          │  │ Expected Return: [2024-07-15]          │   │
│          │  │ Notes: [________________________]     │   │
│          │  └────────────────────────────────────────┘   │
│          │                                               │
│          │  [Cancel] [Assign Device]                     │
└──────────┴──────────────────────────────────────────────┘
```

### 9. Return Device Form

```
┌─────────────────────────────────────────────────────────┐
│  Header  [Return Device]                                 │
├──────────┬──────────────────────────────────────────────┤
│          │                                               │
│  Sidebar  │  Assignment Information                       │
│          │  ┌────────────────────────────────────────┐   │
│          │  │ Device: AST-001 MacBook Pro            │   │
│          │  │ Employee: Jane Doe                     │   │
│          │  │ Assigned: 2024-01-15                   │   │
│          │  │ Condition Before: Excellent            │   │
│          │  └────────────────────────────────────────┘   │
│          │                                               │
│          │  Return Information                            │
│          │  ┌────────────────────────────────────────┐   │
│          │  │ Return Date: [2024-07-15]              │   │
│          │  │ Return Time: [02:30 PM]               │   │
│          │  │ Condition After: [Good ▼]             │   │
│          │  │ Remarks: [________________________]    │   │
│          │  └────────────────────────────────────────┘   │
│          │                                               │
│          │  [Cancel] [Return Device]                     │
└──────────┴──────────────────────────────────────────────┘
```

### 10. Reports Page

```
┌─────────────────────────────────────────────────────────┐
│  Header  [Reports]                                       │
├──────────┬──────────────────────────────────────────────┤
│          │                                               │
│  Sidebar  │  Available Reports                            │
│          │  ┌────────────────────────────────────────┐   │
│          │  │ 📊 Department Assets Report             │   │
│          │  │    Generate report of assets by dept    │   │
│          │  │    [Generate PDF] [Generate Excel]      │   │
│          │  ├────────────────────────────────────────┤   │
│          │  │ 👤 Employee Assignments Report         │   │
│          │  │    Report of devices assigned to emps   │   │
│          │  │    [Generate PDF] [Generate Excel]      │   │
│          │  ├────────────────────────────────────────┤   │
│          │  │ 📦 Available Assets Report              │   │
│          │  │    Report of available devices          │   │
│          │  │    [Generate PDF] [Generate Excel]      │   │
│          │  ├────────────────────────────────────────┤   │
│          │  │ ⚠️ Damaged Assets Report                │   │
│          │  │    Report of damaged devices            │   │
│          │  │    [Generate PDF] [Generate Excel]      │   │
│          │  ├────────────────────────────────────────┤   │
│          │  │ ❌ Lost Assets Report                  │   │
│          │  │    Report of lost devices               │   │
│          │  │    [Generate PDF] [Generate Excel]      │   │
│          │  ├────────────────────────────────────────┤   │
│          │  │ 📋 Assignment History Report           │   │
│          │  │    Complete assignment history          │   │
│          │  │    [Generate PDF] [Generate Excel]      │   │
│          │  ├────────────────────────────────────────┤   │
│          │  │ 🔧 Condition Report                    │   │
│          │  │    Device condition report              │   │
│          │  │    [Generate PDF] [Generate Excel]      │   │
│          │  ├────────────────────────────────────────┤   │
│          │  │ 📈 Asset Utilization Report            │   │
│          │  │    Asset utilization metrics             │   │
│          │  │    [Generate PDF] [Generate Excel]      │   │
│          │  └────────────────────────────────────────┘   │
└──────────┴──────────────────────────────────────────────┘
```

### 11. Login Page

```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│                  [Company Logo]                          │
│                                                         │
│            Asset Tracking System                         │
│                                                         │
│  ┌─────────────────────────────────────────────────┐    │
│  │                                                 │    │
│  │  Email Address                                 │    │
│  │  [________________________]                    │    │
│  │                                                 │    │
│  │  Password                                      │    │
│  │  [________________________]                    │    │
│  │                                                 │    │
│  │  [ ] Remember me                                │    │
│  │                                                 │    │
│  │           [Login]                               │    │
│  │                                                 │    │
│  │  Forgot password?                              │    │
│  │                                                 │    │
│  └─────────────────────────────────────────────────┘    │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### 12. Notifications Panel

```
┌─────────────────────────────────────────────────────────┐
│  🔔 Notifications (5)                    [Mark all read]│
├─────────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────────┐   │
│  │ 🔴 Device Return Due                             │   │
│  │    AST-001 is due for return on 2024-07-15      │   │
│  │    2 hours ago                                  │   │
│  └─────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────┐   │
│  │ 🔴 Warranty Expiring Soon                        │   │
│  │    AST-023 warranty expires on 2024-08-01        │   │
│  │    5 hours ago                                  │   │
│  └─────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────┐   │
│  │ ⚪ Device Returned                              │   │
│  │    AST-045 returned by John Smith               │   │
│  │    1 day ago                                   │   │
│  └─────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────┐   │
│  │ ⚪ New Device Added                             │   │
│  │    AST-099 added to inventory                   │   │
│  │    2 days ago                                  │   │
│  └─────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────┐   │
│  │ ⚪ Maintenance Scheduled                        │   │
│  │    AST-012 scheduled for maintenance            │   │
│  │    3 days ago                                  │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

---

## Component Specifications

### Button Styles

**Primary Button**
- Background: Primary Blue
- Text: White
- Padding: 10px 20px
- Border Radius: 8px
- Hover: Primary Dark

**Secondary Button**
- Background: White
- Text: Primary Blue
- Border: 1px solid Primary Blue
- Padding: 10px 20px
- Border Radius: 8px
- Hover: Light Blue background

**Danger Button**
- Background: Error Red
- Text: White
- Padding: 10px 20px
- Border Radius: 8px
- Hover: Dark Red

### Card Component

**Structure**
- Background: White
- Border: 1px solid Gray 200
- Border Radius: 12px
- Padding: 20px
- Shadow: md

**Variants**
- Stat Card: Large number, label, icon
- Info Card: Title, content, actions
- List Card: Header, list items, footer

### Table Component

**Structure**
- Background: White
- Border: 1px solid Gray 200
- Border Radius: 8px
- Header: Gray 50 background
- Row hover: Gray 50 background
- Border bottom between rows

**Columns**
- Sortable with indicator
- Resizable
- Filterable
- Checkbox for bulk actions

### Form Components

**Input Field**
- Border: 1px solid Gray 300
- Border Radius: 8px
- Padding: 10px 12px
- Focus: Primary Blue border, ring shadow
- Error: Error Red border

**Select Dropdown**
- Same as input field
- Dropdown menu with options
- Searchable for long lists

**Date Picker**
- Calendar popup
- Today button
- Clear button

**Textarea**
- Same as input field
- Min height: 100px
- Resize: vertical

### Status Badge

**Styles**
- Pill shape (full border radius)
- Padding: 4px 12px
- Font size: 12px
- Font weight: 600

**Colors**
- Available: Green background, green text
- Assigned: Blue background, blue text
- Under Maintenance: Orange background, orange text
- Lost: Red background, red text
- Damaged: Dark Red background, dark red text
- Retired: Gray background, gray text

### Modal/Dialog

**Structure**
- Overlay: Black with 50% opacity
- Content: White, rounded corners, shadow
- Header: Title, close button
- Body: Form or content
- Footer: Actions (right-aligned)

**Animations**
- Fade in overlay
- Scale up content
- Smooth transitions

### Toast Notification

**Styles**
- Position: Top-right
- Background: White
- Border: 1px solid Gray 200
- Border Radius: 8px
- Shadow: lg
- Padding: 16px
- Min width: 300px

**Types**
- Success: Green icon
- Error: Red icon
- Warning: Orange icon
- Info: Blue icon

**Animation**
- Slide in from right
- Auto-dismiss after 5 seconds

---

## Responsive Design

### Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

### Mobile Adaptations

**Sidebar**
- Collapsed by default
- Hamburger menu to toggle
- Full-width overlay when open

**Tables**
- Horizontal scroll
- Card view for complex tables
- Simplified columns

**Forms**
- Single column layout
- Full-width inputs
- Stacked buttons

**Charts**
- Smaller size
- Simplified legends
- Touch-friendly interactions

---

## Accessibility

### Keyboard Navigation

- Tab order follows visual layout
- Focus indicators visible
- Skip to main content link
- Keyboard shortcuts for common actions

### Screen Reader Support

- ARIA labels on interactive elements
- Alt text on images
- Semantic HTML structure
- Live regions for dynamic content

### Color Contrast

- Minimum 4.5:1 for normal text
- Minimum 3:1 for large text
- Color not sole indicator of meaning

### Font Sizing

- Base font: 16px
- Respects browser font settings
- Text can be zoomed 200%

---

## Icon System

### Icon Library

- Lucide React (recommended)
- Consistent stroke width: 2px
- Size: 20px (default), 16px (small), 24px (large)

### Common Icons

- Dashboard: `layout-dashboard`
- Devices: `laptop`
- Employees: `users`
- Departments: `building`
- Assignments: `arrow-right-left`
- Maintenance: `wrench`
- Reports: `file-bar-chart`
- Audit: `scroll-text`
- Settings: `settings`
- Search: `search`
- Notifications: `bell`
- User: `user`
- Logout: `log-out`
- Add: `plus`
- Edit: `pencil`
- Delete: `trash-2`
- View: `eye`
- Download: `download`
- Upload: `upload`
- Filter: `filter`
- Sort: `arrow-up-down`
- QR Code: `qr-code`
- Barcode: `barcode`
