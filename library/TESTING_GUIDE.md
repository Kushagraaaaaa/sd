# Library Management System - Testing Guide

## 📋 Complete Testing Scenarios

This guide provides step-by-step testing scenarios for all features of the Library Management System.

---

## TEST 1: User Registration

### Scenario: New User Registration

**Steps:**
1. Open browser: `http://localhost:3000`
2. You should see the Login page, click "Register here" link
3. Fill in the registration form:
   - Full Name: `Alice Johnson`
   - Email: `alice@library.com`
   - Password: `SecurePass123`
   - Confirm Password: `SecurePass123`
4. Click "Register" button

**Expected Result:**
- ✅ Success message appears
- ✅ User automatically logged in
- ✅ Redirected to Dashboard
- ✅ Navbar shows "Welcome, Alice Johnson!"

**Verify:**
- Open DevTools (F12) > Storage > Local Storage
- Check `token` and `user` keys exist
- user contains: id, email, name, role

---

## TEST 2: User Login

### Scenario A: Admin Login

**Steps:**
1. Go to `http://localhost:3000/login`
2. Enter credentials:
   - Email: `admin@library.com`
   - Password: `password`
3. Click "Login" button

**Expected Result:**
- ✅ Login successful message
- ✅ Redirected to Dashboard
- ✅ Navbar shows "Welcome, Admin User!"
- ✅ Badge shows "ADMIN" role
- ✅ Sidebar has "Add Book" option

### Scenario B: Regular User Login

**Steps:**
1. Go to `http://localhost:3000/login`
2. Enter credentials:
   - Email: `user1@library.com`
   - Password: `password`
3. Click "Login" button

**Expected Result:**
- ✅ Login successful message
- ✅ Redirected to Dashboard
- ✅ Navbar shows "Welcome, John Doe!"
- ✅ No "Add Book" option in sidebar (USER only)

### Scenario C: Invalid Credentials

**Steps:**
1. Go to `http://localhost:3000/login`
2. Enter:
   - Email: `admin@library.com`
   - Password: `wrongpassword`
3. Click "Login"

**Expected Result:**
- ✅ Error message appears: "Login failed: Bad credentials"
- ✅ Not redirected to dashboard
- ✅ Remains on login page

---

## TEST 3: View Books

### Scenario: View All Books Listing

**Steps:**
1. Login as any user
2. Click "📖 View Books" in sidebar
3. Observe the book list

**Expected Result:**
- ✅ Table displays with columns: Title, Author, ISBN, Category, Available, Total
- ✅ Shows 12 sample books
- ✅ Available copies shown in green badge (> 0) or red badge (0)
- ✅ Each row shows correct book information
- ✅ No errors in console

**Verify Book Details:**
| Position | Title | Author | Available |
|----------|-------|--------|-----------|
| 1 | The Great Gatsby | F. Scott Fitzgerald | 3/5 |
| 2 | To Kill a Mockingbird | Harper Lee | 2/4 |
| 3 | 1984 | George Orwell | 4/6 |
| 5 | The Catcher in the Rye | J.D. Salinger | 1/3 |

---

## TEST 4: Add Book (Admin Only)

### Scenario: Admin Adding New Book

**Steps:**
1. Login as admin (`admin@library.com`)
2. Click "➕ Add Book" in sidebar
3. Fill form:
   - Title: `The Hobbit Adventures`
   - Author: `J.R.R. Tolkien`
   - ISBN: `978-0547928227`
   - Category: `Fantasy`
   - Publisher: `Mariner Books`
   - Total Copies: `8`
   - Available Copies: `8`
   - Description: `A fantastic adventure story`
4. Click "Add Book" button

**Expected Result:**
- ✅ Success message: "Book added successfully!"
- ✅ Form clears for next entry
- ✅ Message disappears after 3 seconds

**Verify:**
1. Click "📖 View Books"
2. Scroll down in table
3. Should see new book at the end
4. Available copies show as 8

### Scenario: Non-Admin Cannot Add Book

**Steps:**
1. Login as user (`user1@library.com`)
2. Check sidebar

**Expected Result:**
- ✅ "Add Book" option NOT visible in sidebar
- ✅ Only "View Books" and other user options visible

---

## TEST 5: Issue Book

### Scenario A: User Issues Available Book

**Steps:**
1. Login as user (`user1@library.com`)
2. Click "📤 Issue Book" in sidebar
3. Select book from dropdown: `The Great Gatsby`
4. Click "Issue Book" button

**Expected Result:**
- ✅ Success message with due date
- ✅ Message shows: "Book issued successfully! Due date: [date 14 days from now]"
- ✅ Book removed from available list (if no copies left)

**Verify:**
1. Go back to "View Books"
2. Find "The Great Gatsby"
3. Available copies decreased by 1 (3 → 2)

### Scenario B: Cannot Issue Unavailable Book

**Steps:**
1. Go to "📤 Issue Book"
2. Try to select book with 0 available copies

**Expected Result:**
- ✅ Book NOT shown in dropdown (only available books shown)
- ✅ Dropdown shows only books with availableCopies > 0

### Scenario C: Issue Multiple Books

**Steps:**
1. As user1, issue: The Great Gatsby, 1984, Pride and Prejudice
2. Check "📋 Issue History"

**Expected Result:**
- ✅ All 3 books shown with ACTIVE status
- ✅ Each has different due date (same - 14 days from issue)
- ✅ Return button available for each

---

## TEST 6: Issue History

### Scenario: View Personal Issue History

**Steps:**
1. Login as user (`user1@library.com`)
2. Issue a book (if not done)
3. Click "📋 Issue History" in sidebar

**Expected Result:**
- ✅ Table shows all issued books by this user
- ✅ Columns: Book Title, Issued Date, Due Date, Returned Date, Status, Action
- ✅ ACTIVE issues show green badge
- ✅ RETURNED issues show green badge
- ✅ ACTIVE issues have "Return Book" button
- ✅ RETURNED/OVERDUE issues show "-" in Action column

**Verify Status:**
```
ACTIVE    → Green "Active" badge, "Return Book" button visible
RETURNED  → Green "Returned" badge, "-" in action
OVERDUE   → Red "Overdue" badge, "-" in action
```

---

## TEST 7: Return Book

### Scenario: User Returns Issued Book

**Steps:**
1. Login as user
2. Go to "📋 Issue History"
3. Find an ACTIVE book
4. Click "Return Book" button
5. Confirm in dialog: Click "OK"

**Expected Result:**
- ✅ Book status changes from ACTIVE to RETURNED
- ✅ Returned Date populated with today's date
- ✅ "Return Book" button disappears
- ✅ Success message appears

**Verify:**
1. Go to "📖 View Books"
2. Find the returned book
3. Available copies increased by 1

### Scenario: Cannot Return Already Returned Book

**Steps:**
1. Try to return a book with status RETURNED
2. Click "Return Book" button

**Expected Result:**
- ✅ Button disabled or not visible
- ✅ Error message if attempted: "This book has already been returned"

---

## TEST 8: Delete Book (Admin Only)

### Scenario: Admin Deletes Book

**Steps:**
1. Login as admin
2. Go to "📖 View Books"
3. Find a book to delete (e.g., recently added one)
4. Click "Delete" button in Actions column
5. Confirm deletion dialog

**Expected Result:**
- ✅ Book removed from list
- ✅ Success message shows
- ✅ Total books count decreases by 1
- ✅ No issues show for deleted book

### Scenario: Non-Admin Cannot Delete

**Steps:**
1. Login as regular user
2. Go to "📖 View Books"

**Expected Result:**
- ✅ No "Delete" button in table
- ✅ No "Actions" column visible

---

## TEST 9: Authentication & JWT Tokens

### Scenario: Verify JWT Token Storage

**Steps:**
1. Login to the application
2. Open DevTools: F12
3. Go to Storage tab > Local Storage
4. Check `http://localhost:3000`

**Expected Result:**
- ✅ `token` key exists with JWT value (long string starting with eyJ...)
- ✅ `user` key exists with JSON object:
  ```json
  {
    "id": 1,
    "email": "user@example.com",
    "name": "User Name",
    "role": "USER/ADMIN"
  }
  ```

### Scenario: Auto-Logout on Token Expiry

**Steps:**
1. Stay logged in for 24+ hours (if testing, manually delete token)
2. Try to access dashboard or API
3. Or delete token from localStorage and refresh

**Expected Result:**
- ✅ Redirected to login page
- ✅ localStorage cleared
- ✅ Error message if API called without token

### Scenario: Token Sent with Requests

**Steps:**
1. Login and note your token
2. Open DevTools > Network tab
3. Click "View Books"
4. Check request to GET /api/books
5. Look at Request Headers

**Expected Result:**
- ✅ Request header includes:
  ```
  Authorization: Bearer eyJhbGciOiJIUzUxMiJ9...
  ```
- ✅ Response is 200 OK with books data

---

## TEST 10: Error Handling

### Scenario A: Invalid Email Format

**Steps:**
1. Go to login page
2. Enter Email: `notanemail`
3. Enter Password: `password`
4. Try to login

**Expected Result:**
- ✅ Browser validates email format
- ✅ Error tooltip shows: "Please include an '@' in the email address"
- ✅ Cannot submit form

### Scenario B: Password Mismatch on Register

**Steps:**
1. Go to register page
2. Fill:
   - Name: Test
   - Email: test@test.com
   - Password: Pass123
   - Confirm: Pass456
3. Click Register

**Expected Result:**
- ✅ Error shows: "Passwords do not match"
- ✅ Form not submitted
- ✅ No user created

### Scenario C: Network Errors

**Steps:**
1. Stop backend server (Ctrl+C in terminal)
2. Try to login

**Expected Result:**
- ✅ Error message appears
- ✅ Console shows network error
- ✅ Graceful error handling (not blank page)

---

## TEST 11: UI/UX Responsiveness

### Scenario: Desktop View

**Steps:**
1. Open application at full screen
2. Verify layout

**Expected Result:**
- ✅ Navbar at top
- ✅ Sidebar on left (2 cols)
- ✅ Content on right (10 cols)
- ✅ All buttons properly styled
- ✅ Tables properly formatted

### Scenario: Mobile View (DevTools)

**Steps:**
1. Open DevTools (F12)
2. Click device toggle (mobile icon)
3. Choose iPhone/Android size
4. Navigate through pages

**Expected Result:**
- ✅ Layout adapts to mobile
- ✅ Sidebar converts to dropdown/tabs
- ✅ Tables remain readable
- ✅ Buttons properly sized for touch
- ✅ No horizontal scrolling needed

---

## TEST 12: Role-based Access Control

### Scenario A: ADMIN Privileges

**Login as admin and verify:**

| Feature | Access | Form | Visible |
|---------|--------|------|---------|
| View Books | ✅ | Yes | Yes |
| Add Book | ✅ | Yes | Yes (sidebar) |
| Delete Book | ✅ | Yes | Yes (actions) |
| Issue Book | ✅ | Yes | Yes |
| View Issues | ✅ | All issues | Yes |
| Issue History | ✅ | All users | Yes |

### Scenario B: USER Privileges

**Login as user and verify:**

| Feature | Access | Form | Visible |
|---------|--------|------|---------|
| View Books | ✅ | Yes | Yes |
| Add Book | ❌ | No | NO (not in sidebar) |
| Delete Book | ❌ | No | NO (no actions column) |
| Issue Book | ✅ | Yes | Yes |
| View Issues | ❌ | No (own only) | Redirected/Error |
| Issue History | ✅ | Own only | Yes |

---

## TEST 13: Data Persistence

### Scenario: Data Survives Page Refresh

**Steps:**
1. Login and note token in localStorage
2. Issue a book
3. Go to Issue History - verify book shows
4. Press F5 (refresh page)
5. Check Issue History again

**Expected Result:**
- ✅ Still logged in (token persists)
- ✅ Issue still visible
- ✅ No data loss

### Scenario: Database Gets Updated

**Steps:**
1. Note available copies of a book: 3
2. Issue the book
3. Open MySQL: SELECT * FROM books WHERE id = 1;
4. Check available_copies

**Expected Result:**
- ✅ available_copies decreased: 2

---

## TEST 14: Edge Cases

### Scenario A: Issue Last Copy

**Steps:**
1. Find book with availableCopies = 1
2. Issue it
3. Check dropdown

**Expected Result:**
- ✅ Book no longer in dropdown
- ✅ Available copies now 0
- ✅ Red badge shows 0

### Scenario B: Return When No Returned Date

**Steps:**
1. Issue a book (returnedAt = null)
2. Return it immediately
3. Check returnedAt field

**Expected Result:**
- ✅ returnedAt populated with current date/time
- ✅ Status is RETURNED
- ✅ Book becomes available again

### Scenario C: Same User, Multiple Books

**Steps:**
1. User issues 3 different books
2. Return book 1, 3, 2 (out of order)
3. Check history

**Expected Result:**
- ✅ All statuses correct
- ✅ Can return in any order
- ✅ Each return independent

---

## TEST 15: Browser Compatibility

Test on:
- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)

**Expected Result:**
- ✅ All features work same on all browsers
- ✅ UI renders correctly
- ✅ No console errors

---

## 📊 Test Checklist

Print or copy this checklist:

```
[ ] TEST 1: User Registration
[ ] TEST 2: User Login (Admin & User)
[ ] TEST 3: View Books
[ ] TEST 4: Add Book (Admin only)
[ ] TEST 5: Issue Book
[ ] TEST 6: Issue History
[ ] TEST 7: Return Book
[ ] TEST 8: Delete Book (Admin only)
[ ] TEST 9: JWT Authentication
[ ] TEST 10: Error Handling
[ ] TEST 11: UI Responsiveness
[ ] TEST 12: RBAC
[ ] TEST 13: Data Persistence
[ ] TEST 14: Edge Cases
[ ] TEST 15: Browser Compatibility

All Done! ✅
```

---

## 🐛 Bug Report Template

If you find an issue, report it with:

```
Title: Brief description

Steps to Reproduce:
1. ...
2. ...
3. ...

Expected Result:
- What should happen

Actual Result:
- What actually happened

Environment:
- Browser: Chrome 120
- OS: Windows 11
- Backend: Running on port 8080
- Database: MySQL is running

Screenshots/Logs:
[Paste any error messages or logs]
```

---

## ✅ Test Completion

Once all tests pass:
1. ✅ System is working correctly
2. ✅ All features are functional
3. ✅ Error handling works
4. ✅ UI is responsive
5. ✅ Data is persisted correctly
6. ✅ Application is ready for use!

**Happy Testing! 🎉**
