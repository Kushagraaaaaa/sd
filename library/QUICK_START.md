# Library Management System - Quick Start Guide

## ⚡ Quick Start (5 Minutes)

### 1️⃣ Database Setup (1 minute)

```bash
# Terminal: Open MySQL
mysql -u root -p

# Inside MySQL command line
SOURCE /path/to/library/backend/database.sql;
exit;
```

### 2️⃣ Start Backend (30 seconds)

```bash
# Terminal 1:
cd library/backend

# Update password in src/main/resources/application.properties
# Change: spring.datasource.password=

# Then:
mvn spring-boot:run
# Wait for: "Tomcat started on port(s): 8080"
```

### 3️⃣ Start Frontend (30 seconds)

```bash
# Terminal 2:
cd library/frontend
npm install  # First time only
npm start
# Browser opens: http://localhost:3000
```

### 4️⃣ Login to Test (1 minute)

**Admin Login:**
- Email: `admin@library.com`
- Password: `password`

**User Login:**
- Email: `user1@library.com`
- Password: `password`

---

## 🎯 What You Can Do

### As Admin:
```
✅ View all books
✅ Add new books
✅ Update books
✅ Delete books
✅ View all issues
✅ Track user activity
```

### As Regular User:
```
✅ View available books
✅ Issue books to yourself
✅ Return issued books
✅ View your history
```

---

## 📱 Features at a Glance

| Feature | Page | Details |
|---------|------|---------|
| 📖 View Books | Dashboard → View Books | See all available books, availability status |
| ➕ Add Book | Dashboard → Add Book | Admin only - Add new books to library |
| 📤 Issue Book | Dashboard → Issue Book | Select and issue available books |
| 📋 History | Dashboard → Issue History | Track your issued/returned books |

---

## 🛠️ Ports

- **Backend**: http://localhost:8080/api
- **Frontend**: http://localhost:3000
- **MySQL**: localhost:3306

---

## 🔗 Useful URLs

| URL | Purpose |
|-----|---------|
| http://localhost:3000 | Frontend App |
| http://localhost:3000/login | Login Page |
| http://localhost:3000/register | Register Page |
| http://localhost:3000/dashboard | Main Dashboard |
| http://localhost:8080/api/books | All Books API |

---

## 💾 Sample Data

**12 Books pre-loaded:**
- The Great Gatsby
- To Kill a Mockingbird
- 1984
- And 9 more classic books...

**4 Users pre-loaded:**
- 1 Admin
- 3 Regular Users

---

## ❓ Quick Troubleshooting

**Q: Backend won't start**
- A: Check if MySQL is running and password is correct in application.properties

**Q: Frontend shows blank page**
- A: Clear localStorage (F12 > Storage > Local Storage) and refresh

**Q: Port 8080 already in use**
- A: Kill the process using port 8080 or change the port in application.properties

**Q: Cannot login**
- A: Check if database was created correctly using: `USE library_db; SELECT * FROM users;`

---

## 📞 Project Structure at a Glance

```
library/
├── backend/       → Spring Boot application
├── frontend/      → React application
├── README.md      → Full documentation
└── SETUP_GUIDE.md → Detailed setup steps
```

---

## 🚀 You're Ready!

The application is fully functional and ready to use. Start with the **Quick Start** steps above and you'll have the system running in minutes!

**Enjoy your Library Management System! 📚✨**
