MERN OTP Authentication System

A secure authentication system built using MongoDB, Express.js, React.js, and Node.js, implementing password login + OTP verification via mobile SMS.

This project demonstrates how to build a two-step authentication system where:

User signs up with full name, username, mobile, password

User enters username + password

Backend validates password

Backend generates OTP and sends to user mobile

User enters OTP

If OTP valid → user is logged in and redirected to dashboard

✅ Features

✅ User signup with full name, username, mobile, password
✅ Login with username + password
✅ OTP generation on successful password authentication
✅ OTP sent via SMS (Fast2SMS API)
✅ OTP verification page
✅ JSON Web Token (JWT) based authentication
✅ Protected dashboard (only accessible after OTP verification)
✅ React context for authentication state
✅ Clean folder structure (MERN best practices)

✅ Tech Stack
Frontend

React.js

Axios

React Router DOM

Context API

Bootstrap CSS

Backend

Node.js

Express.js

MongoDB

Mongoose

bcryptjs

jsonwebtoken

dotenv

cors

express-validator

Fast2SMS (for OTP SMS sending)

✅ Folder Structure
secure-login-app/
│
├── backend/
│   ├── node_modules/
│   ├── server.js
│   ├── package.json
│   ├── .env
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   └── authRoutes.js
│   ├── controllers/
│   │   └── authController.js
│   ├── utils/
│   │   ├── otpGenerator.js
│   │   └── smsService.js
│   └── middleware/
│       └── authMiddleware.js
│
└── frontend/
    ├── node_modules/
    ├── public/
    ├── src/
    │   ├── api/
    │   │   └── auth.js
    │   ├── components/
    │   │   ├── LoginForm.js
    │   │   ├── SignupForm.js
    │   │   ├── OtpVerification.js
    │   │   └── ProtectedRoute.js
    │   ├── pages/
    │   │   ├── Dashboard.js
    │   │   ├── Home.js
    │   │   └── Signup.js
    │   ├── context/
    │   │   └── AuthContext.js
    │   ├── App.js
    │   ├── index.js
    │   └── index.css
    │
    ├── package.json
    └── README.md

✅ Prerequisites

Make sure you have installed:

✅ Node.js
✅ MongoDB (local or Atlas)
✅ npm or yarn

✅ Backend Setup
cd backend
npm install


Create a .env file:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
FAST2SMS_API_KEY=your_fast2sms_api_key


Run backend:

npm run dev

✅ Frontend Setup
cd frontend
npm install
npm start

✅ API Endpoints
POST /api/signup

Registers a new user with full name, username, mobile, password

Returns success message

POST /api/login

Validates username & password

Generates OTP

Sends OTP to mobile

Returns message: "OTP sent"

POST /api/verify-otp

Checks OTP

If valid → returns JWT token

✅ How the System Works (Flow)

User signs up with full name, username, mobile, password

User enters username + password

Backend checks if password matches

Backend generates a random OTP

OTP is saved in database (expires in 5 mins)

OTP sent to user's mobile number via Fast2SMS

User enters OTP in verification page

Backend validates OTP

On success → returns JWT token

User can now access protected dashboard

✅ Screens (Flow)

Home Page (with signup/login options)

Signup Page

Login Page

OTP Verification Page

Dashboard (Protected Route)

✅ Security Features

🔐 Password hashing (bcrypt)
🔐 JSON Web Token (JWT)
🔐 OTP expiration logic
🔐 Protected API routes
🔐 React ProtectedRoute component
🔐 CORS protection