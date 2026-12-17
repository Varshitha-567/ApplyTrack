
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const applicationRoutes = require("./routes/applicationRoutes");

const {
  notFound,
  errorHandler
} = require("./middleware/errorMiddleware");

const app = express();

// 1. CORS configuration
const allowedOrigins = [
  "http://localhost:5173",
  "https://applytrack-opal.vercel.app",
];
// 2. Body parser
app.use(express.json());
app.use(
  cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// 4. Authentication routes
app.use("/api/auth", authRoutes);
app.use("/api/applications", applicationRoutes);

// 3. Health check route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "ApplyTrack API is running successfully!",
    status: "Server is running",
    database: "Connected"
  });
});

// 5. Handle undefined routes
app.use(notFound);

// 6. Centralized error handler (MUST BE LAST)
app.use(errorHandler);

// 7. Start server after database connection
const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`ApplyTrack server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();
