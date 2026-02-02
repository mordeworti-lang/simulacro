# CRUD Operations - Academic Management System SPA

A production-ready Single Page Application (SPA) built with Vanilla JavaScript ES6 modules, Bootstrap 5, and JSON Server as a mock backend. This enterprise-level application demonstrates clean architecture, proper separation of concerns, and professional coding standards.

## 🎯 Project Overview

This is a comprehensive academic/event management system that allows administrators and visitors to manage students, payments, and course events. The application features a complete authentication system with role-based access control, dynamic routing, and full CRUD operations.

## 🚀 Tech Stack

- **Frontend Framework**: Vanilla JavaScript (ES6 Modules)
- **UI Framework**: Bootstrap 5.3.2
- **Icons**: Bootstrap Icons
- **Backend/API**: JSON Server (Mock REST API)
- **Architecture**: Clean Architecture with modular design
- **Routing**: Custom SPA Router using History API
- **State Management**: Custom Store with LocalStorage persistence

## 🏗 Architecture & Design Patterns

### Architectural Principles

1. **Separation of Concerns**: Clear separation between UI, business logic, and data access layers
2. **Modular Design**: Each feature is self-contained in its own module
3. **Single Responsibility**: Each class/module has one clear purpose
4. **DRY (Don't Repeat Yourself)**: Reusable components and utilities
5. **Defensive Programming**: Comprehensive error handling and validation

### Layer Structure

```
┌─────────────────────────────────────┐
│         Presentation Layer          │
│   (Views, Components, Modules)      │
├─────────────────────────────────────┤
│         Business Logic Layer        │
│  (Services, Validators, Guards)     │
├─────────────────────────────────────┤
│         Data Access Layer           │
│      (API, Store, Storage)          │
├─────────────────────────────────────┤
│         Core & Utilities            │
│   (Config, Constants, Helpers)      │
└─────────────────────────────────────┘
```

## 📁 Folder Structure

```
crud-operations-spa/
│
├── index.html                 # Main HTML entry point
├── db.json                    # JSON Server database
├── package.json              # Dependencies and scripts
├── README.md                 # This file
│
└── src/
    ├── main.js               # Application entry point
    ├── router.js             # SPA Router with History API
    ├── api.js                # Centralized API service
    ├── store.js              # Session state management
    │
    ├── core/
    │   ├── config.js         # Application configuration
    │   └── constants.js      # Global constants
    │
    ├── components/
    │   ├── Alert.js          # Alert notification component
    │   ├── Loader.js         # Loading spinner component
    │   ├── Navbar.js         # Top navigation bar
    │   ├── Sidebar.js        # Sidebar navigation
    │   └── ProtectedLayout.js # Authenticated page layout
    │
    ├── modules/
    │   ├── auth/
    │   │   ├── Login.js              # Login page
    │   │   ├── Register.js           # Registration page
    │   │   ├── authService.js        # Authentication logic
    │   │   └── authGuard.js          # Route protection
    │   │
    │   ├── dashboard/
    │   │   └── Dashboard.js          # Dashboard with statistics
    │   │
    │   ├── students/
    │   │   ├── StudentsList.js       # Students listing
    │   │   ├── StudentForm.js        # Add/Edit student form
    │   │   ├── studentsService.js    # Student CRUD operations
    │   │   └── studentValidators.js  # Student validation rules
    │   │
    │   ├── payments/
    │   │   ├── PaymentsList.js       # Payments listing
    │   │   ├── PaymentForm.js        # Add/Edit payment form
    │   │   ├── paymentsService.js    # Payment CRUD operations
    │   │   └── paymentValidators.js  # Payment validation rules
    │   │
    │   └── events/
    │       ├── EventsList.js         # Events listing with registration
    │       ├── EventForm.js          # Add/Edit event form
    │       ├── eventsService.js      # Event CRUD operations
    │       └── eventValidators.js    # Event validation rules
    │
    └── utils/
        ├── validators.js     # Common validation functions
        ├── helpers.js        # Utility helper functions
        └── storage.js        # LocalStorage abstraction
```

## ✨ Key Features

### Authentication & Authorization

- ✅ User registration with role selection
- ✅ Secure login system
- ✅ Session persistence using LocalStorage
- ✅ Automatic session restoration on page refresh
- ✅ Role-based access control (Admin/Visitor)
- ✅ Protected routes with authentication guards
- ✅ Automatic redirect for unauthorized access

### Students Management

- ✅ View all students (Admin & Visitor)
- ✅ Add new students (Admin only)
- ✅ Edit existing students (Admin only)
- ✅ Delete students (Admin only)
- ✅ Student data validation
- ✅ Avatar generation

### Payments Management

- ✅ View all payments (Admin & Visitor)
- ✅ Create new payments (Admin only)
- ✅ Edit payments (Admin only)
- ✅ Delete payments (Admin only)
- ✅ Link payments to students
- ✅ Payment schedule tracking
- ✅ Currency formatting (INR)

### Events Management

- ✅ View all events (Admin & Visitor)
- ✅ Create new events (Admin only)
- ✅ Edit events (Admin only)
- ✅ Delete events (Admin only)
- ✅ Event registration (Visitor)
- ✅ Capacity management
- ✅ Registration tracking
- ✅ Prevent overbooking

### Dashboard

- ✅ Real-time statistics
- ✅ Total students count
- ✅ Total courses/events count
- ✅ Total payments and revenue
- ✅ Total users count
- ✅ Recent students list
- ✅ Recent payments list

### Technical Features

- ✅ Single Page Application (No page reloads)
- ✅ Custom router with History API
- ✅ Dynamic route parameters
- ✅ Centralized error handling
- ✅ Comprehensive form validation
- ✅ Loading indicators
- ✅ Success/Error notifications
- ✅ Responsive design
- ✅ Clean code architecture
- ✅ Zero console errors

## 📋 Prerequisites

- **Node.js**: Version 14.x or higher
- **npm**: Version 6.x or higher

## 🔧 Installation

1. **Clone or extract the project**

```bash
cd crud-operations-spa
```

2. **Install dependencies**

```bash
npm install
```

This will install:
- `json-server` - Mock REST API server
- `live-server` - Development server with auto-reload
- `concurrently` - Run multiple commands simultaneously

## 🚀 Running the Application

### Option 1: Run Backend and Frontend Separately

**Terminal 1 - Start JSON Server (Backend):**
```bash
npm run server
```
This starts the API server at `http://localhost:3000`

**Terminal 2 - Start Frontend:**
```bash
npm run start
```
This starts the application at `http://localhost:8080`

### Option 2: Run Both Simultaneously

```bash
npm run dev
```

This command runs both the backend and frontend concurrently.

## 👤 Default User Credentials

### Administrator Account
- **Email**: admin@test.com
- **Password**: 123456
- **Role**: admin
- **Permissions**: Full CRUD access to all resources

### Visitor Account
- **Email**: visitor@test.com
- **Password**: 123456
- **Role**: visitor
- **Permissions**: Read-only access, can register for events

## 📱 Application Routes

| Route | Description | Auth Required | Admin Only |
|-------|-------------|---------------|------------|
| `/login` | Login page | No | No |
| `/register` | Registration page | No | No |
| `/dashboard` | Dashboard with stats | Yes | No |
| `/students` | Students list | Yes | No |
| `/students/create` | Add new student | Yes | Yes |
| `/students/edit/:id` | Edit student | Yes | Yes |
| `/payments` | Payments list | Yes | No |
| `/payments/create` | Add new payment | Yes | Yes |
| `/payments/edit/:id` | Edit payment | Yes | Yes |
| `/events` | Events list | Yes | No |
| `/events/create` | Add new event | Yes | Yes |
| `/events/edit/:id` | Edit event | Yes | Yes |

## 🎨 UI/UX Features

- **Consistent Design**: Matches the Figma mockups provided
- **Responsive Layout**: Works on desktop, tablet, and mobile
- **Intuitive Navigation**: Clear sidebar and top navigation
- **Visual Feedback**: Loading spinners and success/error alerts
- **Active Route Highlighting**: Current page highlighted in sidebar
- **Role-Based UI**: Different views for admin and visitor
- **Professional Styling**: Clean, modern Bootstrap 5 design
- **Accessibility**: Semantic HTML and ARIA labels

## 🔒 Security Features

- Password validation (minimum 6 characters)
- Email format validation
- Session token management
- Protected route guards
- Role-based authorization
- XSS prevention with input sanitization

## ✅ Form Validations

### Students
- Name: Required, 3-50 characters
- Email: Required, valid email format
- Phone: Required, numeric, 10-15 digits
- Enrollment Number: Required, numeric
- Date of Admission: Required

### Payments
- Student: Required, must exist
- Payment Schedule: Required
- Bill Number: Required
- Amount Paid: Required, positive number
- Balance Amount: Required, non-negative number
- Date: Required

### Events
- Event Name: Required, 5-100 characters
- Description: Required, minimum 10 characters
- Date: Required
- Location: Required, minimum 3 characters
- Capacity: Required, positive number

## 🎯 Design Decisions

### 1. Vanilla JavaScript Over Frameworks
- Demonstrates fundamental JavaScript knowledge
- No build process complexity
- Faster load times
- Direct DOM manipulation understanding

### 2. ES6 Modules
- Code organization and reusability
- Clear dependency management
- Tree-shaking potential
- Modern JavaScript practices

### 3. Custom Router
- Understanding of SPA routing mechanics
- No external router dependencies
- Full control over routing behavior
- History API implementation

### 4. Centralized API Layer
- Single source of truth for API calls
- Consistent error handling
- Easy to mock or swap backends
- DRY principle adherence

### 5. Component-Based Architecture
- Reusable UI components
- Easier testing and maintenance
- Clear separation of concerns
- Scalable structure

### 6. LocalStorage for Session
- Persistent login sessions
- Works offline (session data)
- Simple implementation
- No backend session management needed

## 🚧 Future Improvements

### Short-term
- [ ] Add search and filter functionality
- [ ] Implement pagination for large datasets
- [ ] Add sorting capabilities to tables
- [ ] Export data to CSV/PDF
- [ ] Add profile editing
- [ ] Implement password recovery

### Long-term
- [ ] Real backend integration (Node.js/Express)
- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] WebSocket for real-time updates
- [ ] Unit and integration tests
- [ ] End-to-end testing with Cypress
- [ ] CI/CD pipeline
- [ ] Docker containerization
- [ ] Advanced analytics dashboard
- [ ] Email notifications
- [ ] File upload functionality
- [ ] Multi-language support
- [ ] Dark mode theme

## 🐛 Known Issues

None currently. All functionality is working as expected.

## 📝 Code Quality Standards

- **No inline JavaScript**: All JS in separate modules
- **No global variables**: Everything scoped properly
- **No magic strings**: Constants used throughout
- **Consistent naming**: camelCase for variables/functions
- **Error handling**: try-catch blocks everywhere
- **Comments**: Where necessary for clarity
- **Clean code**: Self-documenting code practices

## 🧪 Testing the Application

### Manual Testing Checklist

**Authentication:**
- [ ] Register new user
- [ ] Login with admin credentials
- [ ] Login with visitor credentials
- [ ] Logout functionality
- [ ] Session persistence after refresh
- [ ] Protected route redirects

**Students CRUD (Admin):**
- [ ] View students list
- [ ] Add new student
- [ ] Edit existing student
- [ ] Delete student
- [ ] Form validation errors

**Payments CRUD (Admin):**
- [ ] View payments list
- [ ] Add new payment
- [ ] Edit existing payment
- [ ] Delete payment
- [ ] Student selection works

**Events (Admin):**
- [ ] View events list
- [ ] Create new event
- [ ] Edit event
- [ ] Delete event
- [ ] Capacity management

**Events (Visitor):**
- [ ] View events list
- [ ] Register for event
- [ ] Cannot register if full
- [ ] Registration count updates

**Dashboard:**
- [ ] Statistics display correctly
- [ ] Recent lists populate
- [ ] Numbers update dynamically

## 🤝 Contributing

This is a demonstration project. For educational purposes, feel free to:
- Study the code structure
- Adapt for your own projects
- Suggest improvements
- Report issues

## 👨‍💻 Author

**Project**: CRUD Operations SPA  
**Purpose**: Technical Evaluation  
**Built With**: ❤️ and Vanilla JavaScript  
**Year**: 2024

---

## 📞 Support

For questions or issues:
1. Check this README thoroughly
2. Review the code comments
3. Verify all installation steps were followed
4. Ensure Node.js and npm versions are correct
5. Check that both servers (json-server and live-server) are running

---

**Note**: This project demonstrates enterprise-level coding practices using vanilla JavaScript. It's designed to showcase clean architecture, proper separation of concerns, and professional development standards without relying on modern frameworks.