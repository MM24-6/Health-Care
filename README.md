# MM Health Care - MERN Hospital Website

A modern, professional, and fully functional hospital website built with MERN stack (MongoDB, Express, React, Node.js). Features appointment booking, contact forms, admin panel, and secure authentication.

## 🎨 Features

- **Beautiful UI**: Soft blue + pastel green theme with modern design
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Appointment Booking**: Easy-to-use appointment scheduling system
- **Contact Form**: Send messages to the hospital
- **Admin Dashboard**: View and manage appointments and messages
- **✨ NEW - Complete Authentication System**:
  - Admin Sign Up with email verification
  - Secure Login with JWT tokens
  - bcryptjs password hashing
  - Protected routes & dashboard
  - React Context state management
  - Toast notifications for user feedback
  - Auto-logout functionality
- **Database Integration**: MongoDB for persistent data storage
- **Professional Services**: Display of 6+ medical services with icons

## 📁 Project Structure

```
MMHealthCare/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── utils/          # API utilities
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── server/                 # Node.js Backend
│   ├── models/             # MongoDB schemas
│   ├── routes/             # API routes
│   ├── middleware/         # Auth middleware
│   ├── server.js
│   ├── seed.js
│   ├── .env
│   └── package.json
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v14+)
- npm or yarn
- MongoDB (local or Atlas)

### 1. Install Dependencies

**Backend:**
```bash
cd server
npm install
```

**Frontend:**
```bash
cd client
npm install
```

### 2. Setup MongoDB

#### Option A: Local MongoDB
```bash
# Start MongoDB service
mongod
```

#### Option B: MongoDB Atlas (Cloud)
1. Create a free account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get your connection string

### 3. Configure Environment Variables

Create `server/.env` file:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/mmhealthcare
JWT_SECRET=your_jwt_secret_here_make_it_long_and_random
NODE_ENV=development
```

**For MongoDB Atlas**, replace `MONGO_URI` with:
```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/mmhealthcare?retryWrites=true&w=majority
```

### 4. Seed Demo Admin User

```bash
cd server
node seed.js
```

This creates:
- **Email**: admin@mmhealthcare.com
- **Password**: admin123

### 5. Start the Application

**Terminal 1 - Backend:**
```bash
cd server
npm start
# Or with auto-reload:
npm run dev
```

Server runs on: `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd client
npm start
```

Website opens at: `http://localhost:3000`

## � Authentication System

### Admin Sign Up
1. Go to `/signup`
2. Fill in name, email, password
3. Password is securely hashed with bcryptjs
4. Redirect to login page after successful signup

### Admin Login
1. Go to `/login`
2. Enter email and password
3. JWT token generated for 7 days
4. Automatically redirect to admin dashboard

### Admin Dashboard
1. Access at `/admin` (protected route)
2. View all appointments and messages
3. Click "🚪 Logout" to end session
4. Session automatically clears from localStorage

### Default Demo Credentials
```
Email: admin@mmhealthcare.com
Password: admin123
```

### Authentication Features
✅ React Context for global state management  
✅ JWT token storage in localStorage  
✅ Protected routes with automatic redirects  
✅ bcryptjs password hashing (10 rounds)  
✅ Form validation (client & server)  
✅ Toast notifications for all actions  
✅ Auto-login session persistence  
✅ Comprehensive error handling  

**For detailed authentication guide**, see [AUTHENTICATION_GUIDE.md](./AUTHENTICATION_GUIDE.md)

## �📖 Usage

### Patient Features
- **Browse Services**: View all medical services offered
- **Book Appointment**: Select service, date, and time
- **Contact Hospital**: Send messages using the contact form
- **View Information**: Learn about the hospital and doctors

### Admin Features
1. Go to `/login`
2. Login with demo credentials:
   - Email: `admin@mmhealthcare.com`
   - Password: `admin123`
3. Access Admin Panel to:
   - View all appointments
   - View all contact messages
   - Manage patient data

## 🔐 Authentication

- Admin login uses **JWT (JSON Web Tokens)**
- Passwords hashed with **bcryptjs**
- Token stored in localStorage (cleared on logout)
- Protected routes redirect to login if not authenticated

## 🗄️ Database Models

### User Model
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  isAdmin: Boolean,
  timestamps: true
}
```

### Appointment Model
```javascript
{
  patientName: String,
  email: String,
  service: String,
  date: Date,
  message: String,
  timestamps: true
}
```

### Message Model
```javascript
{
  name: String,
  email: String,
  subject: String,
  message: String,
  timestamps: true
}
```

## 🔌 API Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|--------|
| POST | `/api/appointments` | Book appointment | No |
| GET | `/api/appointments` | Get all appointments | Yes (Admin) |
| POST | `/api/messages` | Send contact message | No |
| GET | `/api/messages` | Get all messages | Yes (Admin) |
| POST | `/api/users/login` | Admin login | No |

## 🎨 Pages

- **Home** (`/`): Hero section with services overview
- **About** (`/about`): Hospital information and mission
- **Services** (`/services`): Detailed service descriptions
- **Appointment** (`/appointment`): Appointment booking form
- **Contact** (`/contact`): Contact form and hospital info
- **Login** (`/login`): Admin login page
- **Admin Panel** (`/admin`): Dashboard for admins

## 🛠️ Technologies Used

### Frontend
- React 18
- React Router DOM v6
- Axios
- Bootstrap 5
- React Icons
- CSS3

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- CORS
- dotenv

## 📦 Dependencies

**Frontend (`client/package.json`):**
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.14.0",
  "axios": "^1.4.0",
  "bootstrap": "^5.3.0",
  "react-icons": "^4.10.1"
}
```

**Backend (`server/package.json`):**
```json
{
  "express": "^5.1.0",
  "mongoose": "^8.19.3",
  "cors": "^2.8.5",
  "dotenv": "^17.2.3",
  "bcryptjs": "^3.0.3",
  "jsonwebtoken": "^9.0.2",
  "nodemon": "^3.1.10"
}
```

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check `MONGO_URI` in `.env`
- For Atlas: verify IP whitelist and credentials

### Port Already in Use
```bash
# Change PORT in server/.env
# Or kill the process using the port:
netstat -ano | findstr :5000  # Windows
lsof -i :5000                 # macOS/Linux
```

### CORS Error
- Backend CORS is configured for `http://localhost:3000`
- Update if frontend runs on different port

### Dependencies Not Installing
```bash
npm cache clean --force
npm install --legacy-peer-deps
```

## 📝 Default Admin Credentials

**Email**: admin@mmhealthcare.com  
**Password**: admin123

⚠️ **Security Note**: Change these credentials in production!

## 🌐 Deployment

### Heroku
1. Create `.env` for production
2. Set MongoDB Atlas URI
3. Deploy frontend: `npm run build`
4. Deploy with Git push or Heroku CLI

### Docker (Optional)
Create `Dockerfile` and `docker-compose.yml` for containerization

## 📞 Support

For issues or questions, contact: support@mmhealthcare.com

## 📄 License

© 2025 MM Health Care. All rights reserved.

---

**Made with ❤️ for healthcare professionals**
"# Health-Care" 
