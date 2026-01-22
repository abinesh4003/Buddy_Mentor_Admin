# Learning Management Admin Panel - Role-Based Access Control

This admin panel implements a comprehensive role-based access control system for managing educational products, programs, and sessions.

## Role Hierarchy & Access Control

### 1. Product Manager (Highest Level)
- **Full Access** to all admin panel features
- Can create, edit, delete products
- Can assign Super Admins to products
- Has access to all programs and sessions
- Can manage all admin accounts

**Login:** `pm@admin.com` / `password`

### 2. Super Admin (Product Level)
- **Full Access** to assigned products only
- Can create, edit, delete programs within assigned products
- Can create modules and subjects for programs
- Can manage all 8 session types for their programs
- Can create and manage FP Admins for their programs
- **Cannot** create new products

**Login:** `sa@admin.com` / `password`

### 3. FP Admins (Program Level)

#### Course FP Admin
- **Full Access** (Create, Read, Update, Delete) to 7 session types:
  - Pep Talk
  - Core Pie
  - Standard Practice
  - Lesson Learnt
  - Drill
  - Science & Math
  - Curiosity Seeker
- **No Access** to Tech Diary sessions
- Limited to assigned programs only

**Login:** `course@admin.com` / `password`

#### Account FP, Marketing FP, Mentor FP Admins
- **View Only** access to 7 session types (same as Course FP)
- **No Access** to Tech Diary sessions
- Cannot create, edit, or delete sessions
- Limited to assigned programs only

**Login:** `account@admin.com` / `password`

#### Tech FP Admin
- **No Access** to any session types
- Cannot view, create, edit, or delete any sessions

## Session Types (8 Total)

Each subject in every module has 8 session types:

1. **Pep Talk** - Motivational sessions
2. **Core Pie** - Core learning modules
3. **Standard Practice** - Practice sessions
4. **Lesson Learnt** - Learning reflections
5. **Drill** - Skill building exercises
6. **Science & Math** - STEM subjects
7. **Curiosity Seeker** - Exploration activities
8. **Tech Diary** - Technology learning (restricted access)

## Features

### Authentication & Authorization
- JWT-based authentication
- Role-based route protection
- Permission-based UI rendering
- Session management

### Product Management
- Create and manage educational products
- Assign Super Admins to products
- Product-level access control

### Program Management
- Create programs within products
- Define number of modules per program
- Add subjects to modules
- Automatic session creation (8 per subject)

### Session Management
- Role-based access to different session types
- CRUD operations based on permissions
- Visual permission indicators
- Access level badges

### Admin Management
- Create and assign FP Admins
- Role-based admin creation
- Permission inheritance

## Technical Implementation

### State Management (Redux Toolkit)
- **Auth Slice**: User authentication, roles, permissions
- **Product Slice**: Product management state
- **Program Slice**: Programs, modules, subjects, sessions

### Components
- **Login**: Role-based authentication
- **Dashboard**: Main admin interface
- **Sidebar**: Role-based navigation
- **ProductManager**: Product CRUD operations
- **ProgramManager**: Program and module management
- **SessionManager**: Session management with role-based access

### Utilities
- **ProtectedRoute**: Route-level access control
- **Permissions**: Helper functions for permission checking

## Permission Matrix

| Role | Products | Programs | Sessions (7 types) | Tech Diary | Admin Management |
|------|----------|----------|-------------------|------------|------------------|
| Product Manager | Full | Full | Full | Full | Full |
| Super Admin | View | Full | Full | Full | Create FP |
| Course FP | - | View | Full | - | - |
| Account/Marketing/Mentor FP | - | View | View Only | - | - |
| Tech FP | - | - | - | - | - |

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Login with demo accounts:
- Product Manager: `pm@admin.com` / `password`
- Super Admin: `sa@admin.com` / `password`
- Course FP: `course@admin.com` / `password`
- Account FP: `account@admin.com` / `password`

## Key Features Demonstrated

1. **Hierarchical Access Control**: Clear role hierarchy with appropriate permissions
2. **Session-Level Permissions**: Granular control over different session types
3. **Visual Permission Indicators**: Clear UI feedback for access levels
4. **Protected Routes**: Route-level security based on roles
5. **Dynamic Navigation**: Menu items based on user permissions
6. **Assignment-Based Access**: Super Admins limited to assigned products/programs

This implementation provides a robust foundation for educational content management with proper access controls and scalable architecture.