# FundedSpark

A MERN-stack web platform for a proprietary trading firm, designed to support trader registration, authentication and future trading evaluation services.

## Project Overview

FundedSpark is a proprietary trading firm based in Sheridan, Wyoming, USA. The platform is intended to serve traders interested in Forex, Indices and Cryptocurrency through simulated trading evaluation challenges.

The firm's programme includes challenge account sizes ranging from $10,000 to $200,000. Traders who successfully meet the applicable evaluation requirements may qualify for funded trading opportunities and profit-sharing arrangements under the firm's terms.

This project aims to replace the firm's existing static Framer landing page with a modern web platform.

## Project Objectives

- Develop a responsive and professional web interface.
- Implement user registration and login.
- Establish secure password handling and JWT-based authentication.
- Build a structured backend REST API.
- Connect the application to MongoDB.
- Provide a foundation for future trading evaluation and account-management features.

## Technology Stack

### Frontend
- React 19
- JavaScript (ES6+)
- Vite
- Tailwind CSS v4
- React Router
- Inter Variable Font

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt
- Zod
- Helmet
- CORS
- express-rate-limit

## Implemented Features

### Frontend
- React application setup using Vite.
- Responsive authentication layout.
- Reusable Navbar and Footer components.
- Reusable Button, Input, Alert and Modal components.
- Login page.
- User registration page.
- Forgot Password interface.
- Form state management and validation.
- Authentication API integration.
- Consistent dark fintech-inspired visual design.
- Self-hosted Inter variable font.

### Backend
- Express REST API setup.
- CORS configuration.
- Helmet security middleware.
- MongoDB connection using Mongoose.
- User data model.
- Password hashing using bcrypt.
- Request validation using Zod.
- JWT-based authentication.
- Authentication middleware.
- Registration and login endpoints.
- Protected user information endpoint.
- Rate limiting for login requests.
- Health-check endpoint.

## Project Structure

```text
FundedSpark/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── controllers/
│   │   │   └── authController.js
│   │   ├── middleware/
│   │   │   ├── authMiddleware.js
│   │   │   └── validate.js
│   │   ├── models/
│   │   │   └── User.js
│   │   ├── routes/
│   │   │   └── authRoutes.js
│   │   ├── validators/
│   │   │   └── authValidator.js
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── .gitignore
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   │   ├── Alert.jsx
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── Input.jsx
│   │   │   │   └── Model.jsx
│   │   │   └── layout/
│   │   │       ├── AuthLayout.jsx
│   │   │       ├── Footer.jsx
│   │   │       └── Navbar.jsx
│   │   ├── pages/
│   │   │   ├── ForgotPassword.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
└── README.md
```

## Prerequisites

Install the following before running the project:

- Node.js and npm.
- MongoDB instance (local MongoDB server or MongoDB Atlas).
- Git.
- A code editor such as Visual Studio Code.

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Vrajsaraiya/FundedSpark.git
cd FundedSpark
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory and configure the environment variables required by the backend configuration.

Start the development server:

```bash
npm run dev
```

The backend can also be started using:

```bash
npm start
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
npm install
```

Create a `.env` file in the frontend directory and configure the API base URL:

```env
VITE_API_URL=http://localhost:5000
```

Use the actual backend port configured in the application if it differs from `5000`.

Start the frontend development server:

```bash
npm run dev
```

Vite will display the local development URL in the terminal.

## API Endpoints

The following authentication and health-check endpoints are part of the implemented backend.

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/api/health` | Backend health check | Public |
| POST | `/api/auth/register` | Register a new user | Public |
| POST | `/api/auth/login` | Authenticate an existing user | Public |
| GET | `/api/auth/me` | Retrieve authenticated user information | Protected |

### Authentication

The application uses JWT-based authentication.

- Passwords are hashed using bcrypt before being stored.
- Login validates the submitted credentials.
- Successful authentication returns a JWT.
- Protected routes require a valid Bearer token.
- Authentication middleware verifies the token and retrieves the current user.

Example Authorization header for protected requests:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

## Available Frontend Scripts

Run these commands from the `frontend` directory.

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build |
| `npm run lint` | Run ESLint checks |
| `npm run preview` | Preview the production build |

## Security Considerations

- Environment files containing credentials should not be committed to Git.
- Passwords are stored as bcrypt hashes rather than plaintext.
- JWT secrets must be kept private.
- Backend requests are validated using Zod.
- Helmet provides HTTP security headers.
- Login requests are rate-limited.

## Current Scope and Limitations

The current implementation focuses on the initial setup and authentication phase.

The following features are part of the broader project vision but are not included in the current implementation:

- Automated challenge purchasing and checkout.
- Live trading and drawdown tracking.
- Trader evaluation management.
- Admin console.
- Password-reset email workflow.

The Forgot Password page currently provides an interface but does not perform an actual password-reset operation.

## Future Development

Future development may include:

- Trading challenge management.
- Challenge checkout integration.
- Trader dashboards.
- Trading performance monitoring.
- Drawdown tracking.
- Administrative management tools.

## Project Information

**Project:** FundedSpark  
**Architecture:** MERN Stack  
**Current Development Phase:** Setup and Authentication

---

*FundedSpark – Trade with discipline. Grow with confidence.*