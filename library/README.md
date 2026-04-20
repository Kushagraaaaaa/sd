# Library Management System - Full Stack Application

A complete full-stack Library Management System built with **Java Spring Boot** backend and **React.js** frontend. This application allows users to manage books, issue and return books with a modern web interface.

## Features

### Backend Features
- ✅ User Authentication with JWT tokens
- ✅ Role-based access control (ADMIN and USER)
- ✅ User registration and login
- ✅ Book management (Add, Update, Delete) - Admin only
- ✅ View all books - All users
- ✅ Issue and return books
- ✅ Maintain issue records with status tracking
- ✅ Layered architecture (Controller, Service, Repository)
- ✅ MySQL database with JPA/Hibernate

### Frontend Features
- ✅ Responsive UI with Bootstrap
- ✅ Login and Registration pages
- ✅ Dashboard with navigation
- ✅ View all books with availability status
- ✅ Add books (ADMIN only)
- ✅ Issue books to users
- ✅ Track issue history and return books
- ✅ JWT token-based authentication
- ✅ Protected routes and role-based access
- ✅ Modern UI with Axios API client

## Project Structure

```
library/
├── backend/
│   ├── pom.xml
│   ├── database.sql
│   ├── src/main/java/com/library/
│   │   ├── LibraryManagementApplication.java
│   │   ├── controller/
│   │   │   ├── AuthController.java
│   │   │   ├── BookController.java
│   │   │   └── IssueController.java
│   │   ├── service/
│   │   │   ├── AuthService.java
│   │   │   ├── BookService.java
│   │   │   └── IssueService.java
│   │   ├── repository/
│   │   │   ├── UserRepository.java
│   │   │   ├── BookRepository.java
│   │   │   └── IssueRepository.java
│   │   ├── entity/
│   │   │   ├── User.java
│   │   │   ├── Book.java
│   │   │   └── Issue.java
│   │   ├── dto/
│   │   │   ├── AuthRequest.java
│   │   │   ├── AuthResponse.java
│   │   │   ├── RegisterRequest.java
│   │   │   ├── BookDTO.java
│   │   │   ├── IssueDTO.java
│   │   │   └── ApiResponse.java
│   │   ├── security/
│   │   │   ├── JwtTokenProvider.java
│   │   │   ├── JwtAuthenticationFilter.java
│   │   │   └── CustomUserDetailsService.java
│   │   └── config/
│   │       └── SecurityConfig.java
│   └── src/main/resources/
│       └── application.properties
└── frontend/
    ├── package.json
    ├── public/
    │   └── index.html
    └── src/
        ├── index.js
        ├── App.js
        ├── App.css
        ├── index.css
        ├── pages/
        │   ├── Login.js
        │   ├── Register.js
        │   └── Dashboard.js
        ├── components/
        │   ├── BookList.js
        │   ├── AddBook.js
        │   ├── IssueBook.js
        │   └── IssueHistory.js
        ├── context/
        │   └── AuthContext.js
        ├── services/
        │   └── api.js
        └── styles/
            ├── Auth.css
            ├── Dashboard.css
            └── Components.css
```

## Prerequisites

- **Java**: JDK 17 or higher
- **Maven**: 3.6 or higher
- **MySQL**: 5.7 or higher
- **Node.js**: 14+ (with npm)
- **Git**: For version control

## Setup Instructions

### 1. Database Setup

```bash
# Open MySQL command line
mysql -u root -p

# Run the database setup script
SOURCE /path/to/library/backend/database.sql;

# Verify database creation
USE library_db;
SHOW TABLES;
```

**Sample Login Credentials:**
- **Admin User**: 
  - Email: `admin@library.com`
  - Password: `password` (bcrypt encoded)
  
- **Regular Users**:
  - Email: `user1@library.com` / `user2@library.com` / `user3@library.com`
  - Password: `password` (same for all)

### 2. Backend Setup

```bash
# Navigate to backend directory
cd library/backend

# Update database configuration in application.properties
# Edit: src/main/resources/application.properties
# - spring.datasource.password=your_mysql_password
# - jwt.secret=your_secret_key (change in production)

# Install dependencies
mvn clean install

# Run the backend server
mvn spring-boot:run

# Server will start on http://localhost:8080
# API endpoints will be available at http://localhost:8080/api
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd library/frontend

# Install dependencies
npm install

# Start the development server
npm start

# Application will open at http://localhost:3000
```

## API Endpoints

### Authentication Endpoints
- **POST** `/api/auth/login` - Login user
  - Body: `{ email, password }`
  - Response: JWT token with user details
  
- **POST** `/api/auth/register` - Register new user
  - Body: `{ email, password, name }`
  - Response: JWT token with user details

### Book Endpoints
- **GET** `/api/books` - Get all books (accessible to all)
- **GET** `/api/books/{id}` - Get book by ID
- **POST** `/api/books` - Create new book (ADMIN only)
  - Body: `{ title, author, isbn, description, totalCopies, availableCopies, category, publisher }`
- **PUT** `/api/books/{id}` - Update book (ADMIN only)
- **DELETE** `/api/books/{id}` - Delete book (ADMIN only)

### Issue Endpoints
- **GET** `/api/issues` - Get all issues (ADMIN only)
- **GET** `/api/issues/active` - Get active issues
- **GET** `/api/issues/user/{userId}` - Get user's issues
- **GET** `/api/issues/{id}` - Get issue by ID
- **POST** `/api/issues/issue` - Issue a book
  - Params: `userId, bookId`
- **POST** `/api/issues/return/{issueId}` - Return a book

## Testing the Application

### 1. **Test User Registration**
   - Go to `/register`
   - Enter email, password, and name
   - Click Register
   - Automatically logged in and redirected to Dashboard

### 2. **Test User Login**
   - Go to `/login`
   - Use credentials: `admin@library.com` / `password`
   - Access admin features

### 3. **Test Admin Features**
   - Login as admin
   - Click "Add Book" sidebar option
   - Fill in book details and submit
   - View book in "View Books" section
   - Delete books using the Delete button

### 4. **Test Issue/Return Book**
   - Login as regular user
   - Click "Issue Book" sidebar option
   - Select a book from dropdown
   - Click "Issue Book" button
   - Book availability count decreases

### 5. **Test Issue History**
   - Click "Issue History" sidebar option
   - View all issued books with status
   - Click "Return Book" for active issues
   - Status changes from ACTIVE to RETURNED

### 6. **Test JWT Authentication**
   - Use browser DevTools (F12) Console
   - Check localStorage for `token` and `user` keys
   - API calls automatically include JWT token in Authorization header

## Sample Test Data

### Books Available:
1. **The Great Gatsby** - F. Scott Fitzgerald
2. **To Kill a Mockingbird** - Harper Lee
3. **1984** - George Orwell
4. **Pride and Prejudice** - Jane Austen
5. **The Catcher in the Rye** - J.D. Salinger
6. And 7 more books...

### Users Sample:
- Admin User: `admin@library.com`
- User 1: `user1@library.com`
- User 2: `user2@library.com`
- User 3: `user3@library.com`

All passwords are: `password`

## Technology Stack

### Backend
- **Framework**: Spring Boot 3.2.0
- **Security**: Spring Security + JWT
- **Database**: MySQL 8.0
- **ORM**: JPA/Hibernate
- **Build Tool**: Maven
- **Java Version**: 17

### Frontend
- **Library**: React 18.2.0
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **UI Framework**: Bootstrap 5
- **Styling**: CSS3 with Bootstrap

## Configuration Changes (For Production)

### Backend (application.properties)
```properties
# Change database password
spring.datasource.password=your_secure_password

# Change JWT secret (use a strong key, at least 256 bits)
jwt.secret=your_very_long_and_secure_secret_key_min_256_bits

# JWT expiration (currently 24 hours in milliseconds)
jwt.expiration=86400000

# Update CORS allowed origins
server.allow.cors=true
```

### Frontend (api.js)
```javascript
// Update API base URL for production
const API_BASE_URL = 'https://yourdomain.com/api';

// Update CORS allowed origins in backend SecurityConfig.java
configuration.setAllowedOrigins(Arrays.asList("https://yourdomain.com"));
```

## Error Handling

The application includes comprehensive error handling:

1. **Authentication Errors**
   - Invalid credentials
   - Expired tokens
   - Missing authorization header

2. **Validation Errors**
   - Empty required fields
   - Invalid email format
   - Duplicate email on registration

3. **Business Logic Errors**
   - Book not found
   - User not found
   - Book not available for issue
   - Already returned issues cannot be returned again

4. **Server Errors**
   - Database connection issues
   - Internal server errors

## Future Enhancements

- [ ] Fine/penalty system for overdue books
- [ ] Email notifications for due dates
- [ ] Book reservation system
- [ ] User search history
- [ ] Rating and review system
- [ ] Profile management
- [ ] Admin dashboard with statistics
- [ ] Export reports (PDF/Excel)
- [ ] Payment integration for lost books
- [ ] Mobile app (React Native)

## Troubleshooting

### Backend Issues

**Problem: MySQL Connection Error**
```
Solution: Ensure MySQL is running and credentials are correct in application.properties
```

**Problem: JWT Token Invalid**
```
Solution: Check that jwt.secret in application.properties is the same on all instances
```

### Frontend Issues

**Problem: API 404 Not Found**
```
Solution: Ensure backend server is running on http://localhost:8080
Check CORS configuration in SecurityConfig.java
```

**Problem: Login Redirect Loop**
```
Solution: Clear localStorage in browser DevTools (F12)
Verify JWT token is being saved correctly
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is open source and available under the MIT License.

## Support

For issues and questions:
1. Check the troubleshooting section
2. Review API endpoint documentation
3. Check browser console for errors (F12)
4. Check backend logs in terminal

## Author

Created as a Full Stack Development Project

---

**Happy Coding!** 📚✨

For more information or issues, feel free to reach out!
