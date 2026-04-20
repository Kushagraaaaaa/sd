# Library Management System - Complete Setup Guide

## ⚙️ Complete Step-by-Step Installation Guide

### Prerequisites Check
Before starting, verify you have:

```bash
# Check Java version
java -version
# Should be 17 or higher

# Check Maven version
mvn -version
# Should be 3.6 or higher

# Check MySQL version
mysql --version
# Should be 5.7 or higher

# Check Node.js version
node --version
npm --version
# Node should be 14+ and npm should be 6+
```

---

## PART 1: DATABASE SETUP (MySQL)

### Step 1: Start MySQL Server

**Windows:**
```bash
# Using Command Prompt as Administrator
net start MySQL80
```

**macOS (Homebrew):**
```bash
brew services start mysql
```

**Linux (Ubuntu/Debian):**
```bash
sudo service mysql start
```

### Step 2: Login to MySQL

```bash
mysql -u root -p
# Enter your MySQL root password (default is empty on fresh install)
```

### Step 3: Create Database and Tables

```bash
# Copy entire content of backend/database.sql
# Paste and run in MySQL command line

SOURCE C:/path/to/library/backend/database.sql;
# or use absolute path based on your OS
```

### Step 4: Verify Database Creation

```bash
# Check if database exists
SHOW DATABASES;

# Use the library database
USE library_db;

# Check all tables
SHOW TABLES;

# Verify users table has sample data
SELECT * FROM users;
SELECT * FROM books;

# Exit MySQL
exit;
```

---

## PART 2: BACKEND SETUP (Spring Boot)

### Step 1: Navigate to Backend Directory

```bash
cd "C:/path/to/library/backend"
# Use absolute path to your library folder
```

### Step 2: Update Configuration (IMPORTANT!)

Edit `src/main/resources/application.properties`:

```properties
# Find this line and update with your MySQL password
spring.datasource.password=
# Change to:
spring.datasource.password=your_mysql_root_password

# Find and update if needed (optional but recommended for production)
jwt.secret=your_secret_key_change_this_in_production_environment_please_use_strong_key_at_least_256_bits
# For production, change to a strong random string

# If MySQL runs on different port/host, update:
spring.datasource.url=jdbc:mysql://localhost:3306/library_db
# Format: jdbc:mysql://host:port/database_name
```

### Step 3: Build the Project

```bash
# Clean and build
mvn clean install

# This will:
# - Download all dependencies (first time only, may take 5-10 minutes)
# - Compile Java code
# - Run any tests
# - Create target/ folder

# Wait for "BUILD SUCCESS"
```

**Common Build Issues:**

❌ **Error: "Source option 17 is not supported"**
- Solution: Install JDK 17+
- Alternative: Edit pom.xml, change `<java.version>17</java.version>` to your Java version

❌ **Error: "Unable to download dependencies"**
- Solution: Check internet connection
- Alternative: Try `mvn clean install -DskipTests`

### Step 4: Run the Backend Server

```bash
mvn spring-boot:run

# Expected output:
# 2024-04-10 12:00:00.000  INFO ... : Started LibraryManagementApplication
# 2024-04-10 12:00:02.000  INFO ... : Tomcat started on port(s): 8080

# The backend is now running on http://localhost:8080
```

**Keep this terminal open** while running the application.

### Step 5: Test Backend is Running

Open browser and visit:
```
http://localhost:8080/api/books
```

You should see JSON response with all books.

---

## PART 3: FRONTEND SETUP (React)

### Step 1: Open New Terminal/Command Prompt

**Keep the backend terminal running and open a NEW terminal**

```bash
cd "C:/path/to/library/frontend"
```

### Step 2: Install Dependencies

```bash
npm install

# This will:
# - Read package.json
# - Download all npm packages to node_modules/ (takes 3-5 minutes)
# - Create package-lock.json

# Wait for message:
# "added X packages in X seconds"
```

**If facing issues:**

```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules (if exists)
rm -rf node_modules

# Try install again
npm install
```

### Step 3: Start the React Development Server

```bash
npm start

# Expected output:
# 
# Compiled successfully!
# 
# You can now view library-management-frontend in the browser.
#   Local:            http://localhost:3000
#   On Your Network:  http://xxx.xxx.xxx.xxx:3000
# 
# Note that the development build is not optimized.

# Browser should automatically open to http://localhost:3000
```

**If browser doesn't open:**
- Manually visit: http://localhost:3000
- You should see the Login page

---

## PART 4: TESTING THE APPLICATION

### ✅ Test 1: User Registration

1. Go to http://localhost:3000/register
2. Fill in the form:
   - Name: `Test User`
   - Email: `testuser@example.com`
   - Password: `Test@123`
   - Confirm Password: `Test@123`
3. Click "Register"
4. Verify automatic login and redirect to Dashboard

### ✅ Test 2: User Login

1. Go to http://localhost:3000/login
2. Use admin credentials:
   - Email: `admin@library.com`
   - Password: `password`
3. Click "Login"
4. Should show Dashboard with "Welcome, Admin User!"

### ✅ Test 3: View Books

1. After login, click "📖 View Books" in sidebar
2. Should show table with 12 sample books
3. Check availability badges for each book
4. Columns should show: Title, Author, ISBN, Category, Available, Total

### ✅ Test 4: Add Book (Admin Only)

1. Login as admin
2. Click "➕ Add Book" in sidebar
3. Fill form:
   - Title: `New Book Title`
   - Author: `New Author`
   - ISBN: `978-1234567890`
   - Category: `Science`
   - Publisher: `Test Publisher`
   - Total Copies: `5`
   - Available Copies: `5`
   - Description: `A test book`
4. Click "Add Book"
5. Success message should appear
6. New book should appear in book list

### ✅ Test 5: Issue a Book

1. Login as regular user (user1@library.com / password)
2. Click "📤 Issue Book"
3. Select a book with available copies from dropdown
4. Click "Issue Book"
5. Success message with due date should appear
6. Available copies should decrease by 1

### ✅ Test 6: Issue History

1. Click "📋 Issue History"
2. Should show all books you've issued
3. Status shown as "Active"
4. Click "Return Book" button
5. Status changes to "Returned"
6. Available copies in Book List should increase by 1

### ✅ Test 7: Logout

1. Click "Logout" button in top-right
2. Redirected to Login page
3. Check if localStorage is cleared (F12 > Storage > Local Storage)

---

## PROJECT FOLDER STRUCTURE (Final)

```
library/
├── README.md
├── .gitignore
│
├── backend/
│   ├── pom.xml                    [Maven configuration]
│   ├── database.sql               [Database setup script]
│   │
│   └── src/main/
│       ├── java/com/library/
│       │   ├── LibraryManagementApplication.java
│       │   ├── controller/        [REST API endpoints]
│       │   │   ├── AuthController.java
│       │   │   ├── BookController.java
│       │   │   └── IssueController.java
│       │   ├── service/           [Business logic]
│       │   │   ├── AuthService.java
│       │   │   ├── BookService.java
│       │   │   └── IssueService.java
│       │   ├── repository/        [Data access layer]
│       │   │   ├── UserRepository.java
│       │   │   ├── BookRepository.java
│       │   │   └── IssueRepository.java
│       │   ├── entity/            [Database entities]
│       │   │   ├── User.java
│       │   │   ├── Book.java
│       │   │   └── Issue.java
│       │   ├── dto/               [Data transfer objects]
│       │   │   ├── AuthRequest.java
│       │   │   ├── AuthResponse.java
│       │   │   ├── RegisterRequest.java
│       │   │   ├── BookDTO.java
│       │   │   ├── IssueDTO.java
│       │   │   └── ApiResponse.java
│       │   ├── security/          [JWT & Authentication]
│       │   │   ├── JwtTokenProvider.java
│       │   │   ├── JwtAuthenticationFilter.java
│       │   │   └── CustomUserDetailsService.java
│       │   └── config/            [Configuration classes]
│       │       └── SecurityConfig.java
│       │
│       └── resources/
│           └── application.properties
│
└── frontend/
    ├── package.json               [npm dependencies]
    ├── public/
    │   └── index.html             [HTML entry point]
    │
    └── src/
        ├── index.js               [App entry point]
        ├── App.js                 [Main app component]
        ├── App.css
        ├── index.css
        │
        ├── pages/                 [Page components]
        │   ├── Login.js
        │   ├── Register.js
        │   └── Dashboard.js
        │
        ├── components/            [Reusable components]
        │   ├── BookList.js
        │   ├── AddBook.js
        │   ├── IssueBook.js
        │   └── IssueHistory.js
        │
        ├── context/               [React context]
        │   └── AuthContext.js
        │
        ├── services/              [API client]
        │   └── api.js
        │
        └── styles/                [Component styles]
            ├── Auth.css
            ├── Dashboard.css
            └── Components.css
```

---

## 🔐 Credentials for Testing

### Admin Account
```
Email: admin@library.com
Password: password
Role: ADMIN
```

### Regular User Accounts
```
Email: user1@library.com
Password: password
Role: USER

Email: user2@library.com
Password: password
Role: USER

Email: user3@library.com
Password: password
Role: USER
```

---

## 🌐 API Endpoints Summary

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login and get JWT token

### Books
- `GET /api/books` - Get all books
- `GET /api/books/{id}` - Get book by ID
- `POST /api/books` - Create book (ADMIN only)
- `PUT /api/books/{id}` - Update book (ADMIN only)
- `DELETE /api/books/{id}` - Delete book (ADMIN only)

### Issues
- `GET /api/issues` - Get all issues (ADMIN only)
- `GET /api/issues/active` - Get active issues
- `GET /api/issues/user/{userId}` - Get user's issues
- `POST /api/issues/issue` - Issue a book
- `POST /api/issues/return/{issueId}` - Return a book

---

## 📝 API Request/Response Examples

### Login Request
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@library.com",
    "password": "password"
  }'
```

### Login Response
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzUxMiJ9...",
    "type": "Bearer",
    "id": 1,
    "email": "admin@library.com",
    "name": "Admin User",
    "role": "ADMIN"
  }
}
```

### Get Books Request
```bash
curl -X GET http://localhost:8080/api/books
```

### Get Books Response
```json
{
  "success": true,
  "message": "Books retrieved successfully",
  "data": [
    {
      "id": 1,
      "title": "The Great Gatsby",
      "author": "F. Scott Fitzgerald",
      "isbn": "978-0743273565",
      "availableCopies": 3,
      "totalCopies": 5,
      ...
    }
  ]
}
```

---

## ❌ Troubleshooting

### Backend Issues

**Issue: Port 8080 already in use**
```bash
# Find and kill process on port 8080
# Windows
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# Linux/Mac
lsof -i :8080
kill -9 <PID>
```

**Issue: MySQL Connection Refused**
```bash
# Ensure MySQL is running
# Windows: Services > MySQL80
# Mac: brew services start mysql
# Linux: sudo service mysql start

# Verify connection
mysql -u root -p
```

### Frontend Issues

**Issue: "Cannot find module" errors**
```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

**Issue: CORS errors in console**
- Verify backend SecurityConfig.java has correct CORS configuration
- Both backend and frontend URLs should match

**Issue: Blank page**
- Check browser console (F12)
- Clear localStorage: F12 > Storage > Local Storage > Clear All
- Hard refresh: Ctrl+Shift+R (or Cmd+Shift+R on Mac)

---

## 🚀 Production Deployment Checklist

- [ ] Change JWT secret in application.properties
- [ ] Update database credentials
- [ ] Change CORS allowed origins to production URL
- [ ] Set environment variables for sensitive data
- [ ] Build frontend: `npm run build`
- [ ] Build backend: `mvn clean install`
- [ ] Use Docker for containerization
- [ ] Set up CI/CD pipeline
- [ ] Configure HTTPS/SSL certificate
- [ ] Set up database backups
- [ ] Configure logging and monitoring

---

## 📚 Learn More

- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [React Documentation](https://react.dev)
- [JWT Introduction](https://jwt.io)
- [Bootstrap Documentation](https://getbootstrap.com)
- [Axios Documentation](https://axios-http.com)

---

**Happy Coding! 🎉**
