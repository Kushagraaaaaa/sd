# Library Management System - API Documentation

## Base URL
```
http://localhost:8080/api
```

## Authentication
All protected endpoints require JWT token in header:
```
Authorization: Bearer <token>
```

---

## 🔐 Authentication Endpoints

### 1. User Registration

**Endpoint:** `POST /auth/register`

**Description:** Register a new user account

**Request Body:**
```json
{
  "email": "newuser@example.com",
  "password": "password123",
  "name": "John Doe"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Registration successful",
  "data": {
    "token": "eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJ1c2VyQGV4YW1wbGUuY29tIiwiaWF0IjoxNzEyNzU0ODAwLCJleHAiOjE3MTI4NDEyMDB9...",
    "type": "Bearer",
    "id": 5,
    "email": "newuser@example.com",
    "name": "John Doe",
    "role": "USER"
  }
}
```

**Response (400 Bad Request):**
```json
{
  "success": false,
  "message": "Registration failed: Email already exists"
}
```

---

### 2. User Login

**Endpoint:** `POST /auth/login`

**Description:** Login user and get JWT token

**Request Body:**
```json
{
  "email": "admin@library.com",
  "password": "password"
}
```

**Response (200 OK):**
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

**Response (401 Unauthorized):**
```json
{
  "success": false,
  "message": "Login failed: Bad credentials"
}
```

---

## 📚 Book Endpoints

### 1. Get All Books

**Endpoint:** `GET /books`

**Description:** Retrieve all books (accessible to all authenticated users)

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200 OK):**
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
      "description": "A novel of the Jazz Age set in Long Island, New York.",
      "totalCopies": 5,
      "availableCopies": 3,
      "category": "Classic Fiction",
      "publisher": "Scribner",
      "createdAt": "2024-04-10T10:30:00",
      "updatedAt": "2024-04-10T10:30:00"
    },
    ...
  ]
}
```

---

### 2. Get Book by ID

**Endpoint:** `GET /books/{id}`

**Description:** Retrieve a specific book by ID

**Parameters:**
- `id` (path, required): Book ID

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Book retrieved successfully",
  "data": {
    "id": 1,
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "isbn": "978-0743273565",
    "description": "A novel of the Jazz Age set in Long Island, New York.",
    "totalCopies": 5,
    "availableCopies": 3,
    "category": "Classic Fiction",
    "publisher": "Scribner",
    "createdAt": "2024-04-10T10:30:00",
    "updatedAt": "2024-04-10T10:30:00"
  }
}
```

**Response (404 Not Found):**
```json
{
  "success": false,
  "message": "Book not found"
}
```

---

### 3. Create Book (ADMIN ONLY)

**Endpoint:** `POST /books`

**Description:** Add a new book to the library

**Required Role:** ADMIN

**Headers:**
```
Authorization: Bearer <admin_token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "New Book Title",
  "author": "Book Author",
  "isbn": "978-1234567890",
  "description": "Book description here",
  "totalCopies": 5,
  "availableCopies": 5,
  "category": "Fiction",
  "publisher": "Publisher Name"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Book created successfully",
  "data": {
    "id": 13,
    "title": "New Book Title",
    "author": "Book Author",
    "isbn": "978-1234567890",
    "description": "Book description here",
    "totalCopies": 5,
    "availableCopies": 5,
    "category": "Fiction",
    "publisher": "Publisher Name",
    "createdAt": "2024-04-10T12:00:00",
    "updatedAt": "2024-04-10T12:00:00"
  }
}
```

**Response (403 Forbidden):**
```json
{
  "success": false,
  "message": "Access Denied"
}
```

---

### 4. Update Book (ADMIN ONLY)

**Endpoint:** `PUT /books/{id}`

**Description:** Update an existing book

**Required Role:** ADMIN

**Parameters:**
- `id` (path, required): Book ID

**Request Body:**
```json
{
  "title": "Updated Title",
  "author": "Updated Author",
  "isbn": "978-1234567890",
  "totalCopies": 10,
  "availableCopies": 8,
  "category": "Science Fiction",
  "publisher": "New Publisher",
  "description": "Updated description"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Book updated successfully",
  "data": {
    "id": 1,
    "title": "Updated Title",
    ...
  }
}
```

---

### 5. Delete Book (ADMIN ONLY)

**Endpoint:** `DELETE /books/{id}`

**Description:** Delete a book from the library

**Required Role:** ADMIN

**Parameters:**
- `id` (path, required): Book ID

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Book deleted successfully"
}
```

---

## 📋 Issue Endpoints

### 1. Get All Issues (ADMIN ONLY)

**Endpoint:** `GET /issues`

**Description:** Get all book issues in the system

**Required Role:** ADMIN

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Issues retrieved successfully",
  "data": [
    {
      "id": 1,
      "userId": 2,
      "userName": "John Doe",
      "bookId": 1,
      "bookTitle": "The Great Gatsby",
      "issuedAt": "2024-04-05T10:30:00",
      "dueDate": "2024-04-19T10:30:00",
      "returnedAt": null,
      "status": "ACTIVE",
      "remarks": null
    }
  ]
}
```

---

### 2. Get Active Issues

**Endpoint:** `GET /issues/active`

**Description:** Get all currently active issues

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Active issues retrieved successfully",
  "data": [
    {
      "id": 1,
      "userId": 2,
      "userName": "John Doe",
      "bookId": 1,
      "bookTitle": "The Great Gatsby",
      "issuedAt": "2024-04-05T10:30:00",
      "dueDate": "2024-04-19T10:30:00",
      "returnedAt": null,
      "status": "ACTIVE",
      "remarks": null
    }
  ]
}
```

---

### 3. Get User's Issues

**Endpoint:** `GET /issues/user/{userId}`

**Description:** Get all issues for a specific user

**Parameters:**
- `userId` (path, required): User ID

**Response (200 OK):**
```json
{
  "success": true,
  "message": "User issues retrieved successfully",
  "data": [
    {
      "id": 1,
      "userId": 2,
      "userName": "John Doe",
      "bookId": 1,
      "bookTitle": "The Great Gatsby",
      "issuedAt": "2024-04-05T10:30:00",
      "dueDate": "2024-04-19T10:30:00",
      "returnedAt": null,
      "status": "ACTIVE",
      "remarks": null
    },
    {
      "id": 3,
      "userId": 2,
      "userName": "John Doe",
      "bookId": 5,
      "bookTitle": "The Catcher in the Rye",
      "issuedAt": "2024-03-15T14:20:00",
      "dueDate": "2024-03-29T14:20:00",
      "returnedAt": "2024-03-28T11:45:00",
      "status": "RETURNED",
      "remarks": null
    }
  ]
}
```

---

### 4. Get Issue by ID

**Endpoint:** `GET /issues/{id}`

**Description:** Get details of a specific issue

**Parameters:**
- `id` (path, required): Issue ID

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Issue retrieved successfully",
  "data": {
    "id": 1,
    "userId": 2,
    "userName": "John Doe",
    "bookId": 1,
    "bookTitle": "The Great Gatsby",
    "issuedAt": "2024-04-05T10:30:00",
    "dueDate": "2024-04-19T10:30:00",
    "returnedAt": null,
    "status": "ACTIVE",
    "remarks": null
  }
}
```

---

### 5. Issue a Book

**Endpoint:** `POST /issues/issue`

**Description:** Issue a book to a user

**Query Parameters:**
- `userId` (required): The user ID
- `bookId` (required): The book ID

**Example URL:**
```
POST /issues/issue?userId=2&bookId=1
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Book issued successfully",
  "data": {
    "id": 4,
    "userId": 2,
    "userName": "John Doe",
    "bookId": 1,
    "bookTitle": "The Great Gatsby",
    "issuedAt": "2024-04-10T14:50:00",
    "dueDate": "2024-04-24T14:50:00",
    "returnedAt": null,
    "status": "ACTIVE",
    "remarks": null
  }
}
```

**Response (400 Bad Request):**
```json
{
  "success": false,
  "message": "Error issuing book: Book is not available"
}
```

---

### 6. Return a Book

**Endpoint:** `POST /issues/return/{issueId}`

**Description:** Return an issued book

**Parameters:**
- `issueId` (path, required): The issue ID

**Example URL:**
```
POST /issues/return/1
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Book returned successfully",
  "data": {
    "id": 1,
    "userId": 2,
    "userName": "John Doe",
    "bookId": 1,
    "bookTitle": "The Great Gatsby",
    "issuedAt": "2024-04-05T10:30:00",
    "dueDate": "2024-04-19T10:30:00",
    "returnedAt": "2024-04-10T15:00:00",
    "status": "RETURNED",
    "remarks": null
  }
}
```

**Response (400 Bad Request):**
```json
{
  "success": false,
  "message": "Error returning book: This book has already been returned"
}
```

---

## 🔒 HTTP Status Codes

| Code | Meaning | Example Scenarios |
|------|---------|-------------------|
| 200 | OK | Successful GET, PUT requests |
| 201 | Created | Book/User successfully created |
| 400 | Bad Request | Invalid data, validation error |
| 401 | Unauthorized | Missing/invalid JWT token |
| 403 | Forbidden | User lacks required role/permission |
| 404 | Not Found | Resource doesn't exist |
| 500 | Server Error | Database error, unexpected error |

---

## 🧪 Test with cURL

### Test Login:
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@library.com",
    "password": "password"
  }'
```

### Test Get Books (with token):
```bash
curl -X GET http://localhost:8080/api/books \
  -H "Authorization: Bearer <your_token_here>"
```

### Test Issue Book:
```bash
curl -X POST "http://localhost:8080/api/issues/issue?userId=2&bookId=1" \
  -H "Authorization: Bearer <your_token_here>"
```

---

## 📊 Database Schema

### Users Table
```
- id (BIGINT, Primary Key)
- email (VARCHAR 255, UNIQUE)
- password (VARCHAR 255, hashed)
- name (VARCHAR 255)
- role (ENUM: ADMIN, USER)
- created_at (TIMESTAMP)
```

### Books Table
```
- id (BIGINT, Primary Key)
- title (VARCHAR 255)
- author (VARCHAR 255)
- isbn (VARCHAR 255)
- description (TEXT)
- total_copies (INT)
- available_copies (INT)
- category (VARCHAR 100)
- publisher (VARCHAR 255)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)
```

### Issues Table
```
- id (BIGINT, Primary Key)
- user_id (BIGINT, Foreign Key)
- book_id (BIGINT, Foreign Key)
- issued_at (TIMESTAMP)
- due_date (TIMESTAMP)
- returned_at (TIMESTAMP)
- status (ENUM: ACTIVE, RETURNED, OVERDUE)
- remarks (TEXT)
```

---

## 🚀 Example Workflow

1. **Register User:**
   ```
   POST /auth/register
   → Get JWT token
   ```

2. **Get Books:**
   ```
   GET /books
   → View all available books
   ```

3. **Issue a Book:**
   ```
   POST /issues/issue?userId=2&bookId=1
   → Book issued, available_copies decreased
   ```

4. **View Issue History:**
   ```
   GET /issues/user/2
   → See all issued books by user
   ```

5. **Return a Book:**
   ```
   POST /issues/return/1
   → Update status to RETURNED, increase available_copies
   ```

---

## Notes
- All timestamps are in ISO 8601 format
- JWT tokens expire after 24 hours (86400000 milliseconds)
- Book availability changes when issues are created and returned
- Deleted books cascade delete related issues
- Deleted users cascade delete related issues
