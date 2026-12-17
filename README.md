# ApplyTrack – Student Job Application Management System

ApplyTrack is a MERN stack web application designed to help students organize and track their job applications in one place. It provides a centralized dashboard to manage application statuses, monitor interview progress, and maintain job-related information.

## Live Demo

- **Frontend:** https://applytrack-opal.vercel.app/
- **Backend API:** https://applytrack-1-3xgv.onrender.com/

## Application Screenshots

### Login Page
![ApplyTrack Login](screenshots/login.png)

### Registration Page
![ApplyTrack Registration](screenshots/register.png)

### Dashboard
![ApplyTrack Dashboard](screenshots/dashboard.png)

### Applications Management
![ApplyTrack Applications](screenshots/applications.png)

### Add Application
![Add Application](screenshots/add-application.png)

## Features

- User registration and login.
- Password hashing and JWT-based authentication.
- Protected routes and user-specific application data.
- Dashboard with application statistics.
- Create, view, update, and delete job applications.
- Search applications by company or role.
- Filter applications by status and job type.
- Track Applied, Interview, Selected, and Rejected statuses.
- Responsive user interface.

## Technology Stack

**Frontend**
- React.js
- Vite
- React Router
- Axios
- CSS
- Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs
- express-validator

**Deployment**
- Vercel – Frontend
- Render – Backend
- MongoDB Atlas – Database

## Project Structure

```text
ApplyTrack/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── .env.example
│   ├── server.js
│   └── package.json
│
├── screenshots/
│   ├── login.png
│   ├── register.png
│   ├── dashboard.png
│   ├── applications.png
│   └── add-application.png
│
├── .gitignore
└── README.md
```

## Installation and Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/Varshitha-567/applytrack.git
cd applytrack
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

### 3. Start the backend

```bash
npm run dev
```

Backend runs at `http://localhost:5000`.

### 4. Install frontend dependencies

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

### 5. Start the frontend

```bash
npm run dev
```

Frontend runs at `http://localhost:5173`.

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/auth/me` | Get logged-in user |

### Applications

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/applications` | Create application |
| GET | `/api/applications` | Get user's applications |
| GET | `/api/applications/stats` | Get dashboard statistics |
| GET | `/api/applications/:id` | Get an application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |

Protected endpoints require a valid JWT bearer token.

## Security

- Passwords are hashed before storage.
- JWT authentication protects private endpoints.
- Application records are associated with individual users.
- Backend queries enforce user-specific data access.
- Environment variables are used for sensitive configuration.
- Environment files containing secrets must not be committed to GitHub.

## Testing

The following areas should be verified before final submission:

- Registration and login.
- Authentication and protected routes.
- Application CRUD operations.
- Search and filtering.
- Dashboard statistics.
- User data isolation.
- Input validation and error handling.
- Responsive frontend behavior.

## Future Improvements

- Email notifications for interview reminders.
- Calendar integration.
- Resume and document management.
- Application analytics and progress reports.

## Author

**Kornepati Varshitha**

- GitHub: https://github.com/Varshitha-567

## License

This project is developed for educational and portfolio purposes.