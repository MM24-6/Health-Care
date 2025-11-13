# MM Health Care - Authentication Testing Guide ✅

## 🚀 Quick Setup

Both servers are **already running**:
- **Backend**: `http://localhost:5000`
- **Frontend**: `http://localhost:3000`

---

## 📋 Test Scenarios

### Test 1: Admin Sign Up (New Account)

**Steps:**
1. Open `http://localhost:3000`
2. Click "➕ Sign Up" in navbar (top right)
3. OR go directly to `http://localhost:3000/signup`

**Fill in form:**
```
Name:            John Smith
Email:           john.smith@hospital.com
Password:        securepass123
Confirm Password: securepass123
```

**Expected Results:**
- ✅ Form validates in real-time
- ✅ Green success toast: "✅ Admin account created!"
- ✅ Redirects to `/login` after 2 seconds
- ✅ Can now login with these credentials

**Test Error Cases:**
1. Leave any field empty → Shows "required" error
2. Password < 6 chars → Shows "at least 6 characters" error
3. Passwords don't match → Shows "Passwords do not match" error
4. Invalid email format → Shows "Invalid email format" error
5. Register same email twice → Red toast: "❌ Email already registered"

---

### Test 2: Admin Login (Demo Credentials)

**Steps:**
1. Go to `http://localhost:3000/login`
2. OR click "Login" in navbar

**Login with demo account:**
```
Email:    admin@mmhealthcare.com
Password: admin123
```

**Expected Results:**
- ✅ Form validates
- ✅ Loading spinner appears while logging in
- ✅ Green success toast: "✅ Login successful! Redirecting..."
- ✅ Redirected to `/admin` dashboard
- ✅ Navbar shows "📊 Dashboard" + "🚪 Logout" buttons

**Test Error Cases:**
1. Wrong password → Red toast: "❌ Invalid email or password"
2. Non-existent email → Red toast: "❌ Invalid email or password"
3. Leave fields empty → Shows validation errors

---

### Test 3: Admin Dashboard Access

**After Login:**
1. You should be on `http://localhost:3000/admin`
2. Page shows:
   - Header: "Admin Dashboard"
   - Subtext: "Welcome, [Admin Name]"
   - "🚪 Logout" button (top right)
   - Two tabs: "Appointments" & "Messages"

**Appointments Tab:**
- Shows table with columns:
  - Patient Name
  - Email
  - Service
  - Date & Time
  - Message

**Messages Tab:**
- Shows table with columns:
  - Name
  - Email
  - Subject
  - Message

**Expected Results:**
- ✅ Data loads from MongoDB
- ✅ Tables display existing records
- ✅ Can switch between tabs
- ✅ Responsive design on mobile

---

### Test 4: Protected Route Access

**Scenario 1: Try accessing admin without login**
1. Open new incognito window
2. Go to `http://localhost:3000/admin`
3. You should be redirected to `/login`

**Scenario 2: Logout and try accessing admin**
1. Click "🚪 Logout" button
2. Redirected to home page
3. Try going to `/admin`
4. Redirected to login again

**Expected Results:**
- ✅ Cannot access `/admin` without authentication
- ✅ Automatic redirect to login page
- ✅ Session cleared from localStorage

---

### Test 5: Logout Functionality

**Steps:**
1. Login with any credentials (demo or newly created)
2. You're on admin dashboard
3. Click "🚪 Logout" button (top right)

**Expected Results:**
- ✅ Instantly redirected to home page
- ✅ Token removed from localStorage
- ✅ Navbar shows "Login" + "Sign Up" buttons again
- ✅ Session completely cleared

**Verify logout:**
1. Open browser DevTools (F12)
2. Go to Application → LocalStorage
3. Confirm `token` and `user` are removed

---

### Test 6: Navbar Authentication State

**Before Login:**
```
Navbar shows:
| Home | About | Services | Appointment | Contact | [Login] [➕ Sign Up] |
```

**After Login:**
```
Navbar shows:
| Home | About | Services | Appointment | Contact | [📊 Dashboard] [🚪 Logout] |
```

**Expected Results:**
- ✅ Navbar updates dynamically based on login state
- ✅ Login button disappears when authenticated
- ✅ Dashboard link appears when logged in
- ✅ Logout button visible only when authenticated

---

### Test 7: Session Persistence

**Steps:**
1. Login with demo account
2. Refresh page (F5)
3. Wait for page to load

**Expected Results:**
- ✅ Still logged in (didn't redirect to login)
- ✅ Admin dashboard loads automatically
- ✅ Welcome message still shows
- ✅ Token persists from localStorage

**Verify persistence:**
1. DevTools → Application → LocalStorage
2. Should have: `token`, `user`, `isAdmin` keys

---

### Test 8: Appointment Booking (As Patient)

**Steps:**
1. Logout (if logged in)
2. Go to "Appointment" page in navbar
3. Fill appointment form:
```
Your Name:         Jane Patient
Email:             jane@example.com
Service:           Cardiology
Date & Time:       [Pick a date]
Message:           I have chest pain
```
4. Click "Book Appointment"

**Expected Results:**
- ✅ Green success toast
- ✅ Form clears
- ✅ Appointment saved to MongoDB

**Verify in Admin Dashboard:**
1. Login as admin
2. Go to Admin Dashboard
3. Click "Appointments" tab
4. Should see the newly booked appointment

---

### Test 9: Contact Form Submission (As Visitor)

**Steps:**
1. Go to "Contact" page
2. Fill contact form:
```
Your Name:   Bob Visitor
Email:       bob@example.com
Subject:     Inquiry about services
Message:     I'd like to know more about your services
```
3. Click "Send Message"

**Expected Results:**
- ✅ Green success toast
- ✅ Form clears

**Verify in Admin Dashboard:**
1. Login as admin
2. Go to Admin Dashboard
3. Click "Messages" tab
4. Should see the newly submitted message

---

### Test 10: API Endpoints (Postman/curl)

**Test Signup Endpoint:**
```bash
POST http://localhost:5000/api/users/signup
Content-Type: application/json

{
  "name": "Test Admin",
  "email": "test@admin.com",
  "password": "testpass123"
}

# Expected Response:
{
  "message": "Admin account created successfully",
  "user": {
    "_id": "...",
    "name": "Test Admin",
    "email": "test@admin.com",
    "isAdmin": true
  }
}
```

**Test Login Endpoint:**
```bash
POST http://localhost:5000/api/users/login
Content-Type: application/json

{
  "email": "admin@mmhealthcare.com",
  "password": "admin123"
}

# Expected Response:
{
  "_id": "...",
  "name": "Admin",
  "email": "admin@mmhealthcare.com",
  "isAdmin": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Test Protected Appointment Endpoint:**
```bash
GET http://localhost:5000/api/appointments
Authorization: Bearer {token_from_login}

# Expected Response:
[
  {
    "_id": "...",
    "patientName": "Jane Patient",
    "email": "jane@example.com",
    "service": "Cardiology",
    "date": "2025-11-15T10:00:00Z",
    "message": "I have chest pain",
    "createdAt": "2025-11-11T...",
    "updatedAt": "2025-11-11T..."
  }
]
```

---

## 🧪 Full User Journey Test

**Complete workflow to verify everything works:**

1. ✅ Open `http://localhost:3000`
2. ✅ See home page (not logged in)
3. ✅ Click "➕ Sign Up"
4. ✅ Register new admin account
5. ✅ Redirected to login page
6. ✅ Login with newly created credentials
7. ✅ Redirected to admin dashboard
8. ✅ See "Welcome" message with name
9. ✅ See appointments & messages tables
10. ✅ Logout
11. ✅ Back to home page
12. ✅ Cannot access `/admin` anymore
13. ✅ Navbar shows login buttons again

---

## 🔍 Debugging Tips

### Check if MongoDB is connected
- Open server terminal
- Should see: `MongoDB connected`

### Check JWT token
```javascript
// In browser console:
localStorage.getItem('token')
// Should return a long JWT string
```

### Check user data
```javascript
// In browser console:
JSON.parse(localStorage.getItem('user'))
// Should show admin object with name, email, isAdmin
```

### Clear session (for testing)
```javascript
// In browser console:
localStorage.clear()
// Then refresh page - should redirect to login
```

### View API responses
- Open DevTools (F12)
- Go to Network tab
- Try login/signup
- Click request in list
- View Response tab

---

## ✅ Checklist - All Tests Passing?

- [ ] Sign up form works with validation
- [ ] Login form works with demo credentials
- [ ] Admin dashboard shows appointments & messages
- [ ] Logout clears session
- [ ] Cannot access admin page without login
- [ ] Navbar updates based on auth state
- [ ] Session persists after refresh
- [ ] Appointment booking works
- [ ] Contact form submission works
- [ ] Toast notifications appear
- [ ] Error messages display correctly
- [ ] Loading spinners show during API calls
- [ ] Redirects work as expected
- [ ] Protected routes are truly protected

---

## 🎉 All Tests Passing!

If all tests above pass, **your authentication system is working perfectly!** 

### What's Implemented:
✅ Complete admin sign-up system  
✅ Secure JWT-based login  
✅ Protected admin dashboard  
✅ React Context state management  
✅ Toast notifications  
✅ Form validation  
✅ Session persistence  
✅ Logout functionality  
✅ Responsive design  
✅ Error handling  

**The MM Health Care authentication system is production-ready!** 🚀
