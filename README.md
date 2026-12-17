# ApplyTrack – Student Job Application Management System

## Overview
ApplyTrack is a MERN stack web application that helps students manage and track their job applications in one place.

## Features
- User registration and login
- JWT-based authentication
- Secure password hashing
- Dashboard with application statistics
- Create, view, update and delete job applications
- Search and filter applications
- User-specific application data
- Responsive user interface
- Input validation and error handling

## Technology Stack

**Frontend**
- React
- Vite
- React Router
- Axios
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt

## Project Structure
```text
ApplyTrack/
├── client/
├── server/
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository
```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd ApplyTrack
```

### 2. Install backend dependencies
```bash
cd server
npm install
```

### 3. Configure backend environment variables

Create `server/.env` using `server/.env.example` as a reference.

Configure:
- PORT
- MONGODB_URI
- JWT_SECRET
- CLIENT_URL
- NODE_ENV

### 4. Start backend
```bash
npm run dev
```

### 5. Install frontend dependencies

Open another terminal:
```bash
cd client
npm install
```

### 6. Configure frontend

Create `client/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

### 7. Start frontend
```bash
npm run dev
```

Open `http://localhost:5173`.

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login |
| GET | /api/auth/me | Get current user |

### Applications
| Method | Endpoint | Description |
|---|---|---|
| GET | /api/applications | List applications |
| POST | /api/applications | Create application |
| GET | /api/applications/stats | Dashboard statistics |
| GET | /api/applications/:id | Get application |
| PUT | /api/applications/:id | Update application |
| DELETE | /api/applications/:id | Delete application |

## Security
- Passwords are hashed using bcrypt.
- Protected API endpoints use JWT authentication.
- Application records are scoped to the authenticated user.
- Environment secrets are excluded from Git.

## Testing
Document the registration, authentication, CRUD, search, filtering, dashboard, validation and user-isolation tests that you actually performed.

## Author
Kornepati Varshitha

## License
Add the license you choose, if applicable.
