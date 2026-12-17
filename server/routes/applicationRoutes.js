
const express = require("express");

const protect = require("../middleware/authMiddleware");
const validateRequest = require("../middleware/validateRequest");

const {
  validateApplication,
  validateApplicationUpdate,
  validateApplicationQuery
} = require("../middleware/validators");

const {
  createApplication,
  getApplications,
  getApplicationById,
  updateApplication,
  deleteApplication,
  getDashboardStats
} = require("../controllers/applicationController");

const router = express.Router();

// Protect all application routes
router.use(protect);

// Dashboard statistics
router.get("/stats", getDashboardStats);

// Create application
router.post(
  "/",
  validateApplication,
  validateRequest,
  createApplication
);

// Get applications with search and filtering
router.get(
  "/",
  validateApplicationQuery,
  validateRequest,
  getApplications
);

// Get one application
router.get("/:id", getApplicationById);

// Update application
router.put(
  "/:id",
  validateApplicationUpdate,
  validateRequest,
  updateApplication
);

// Delete application
router.delete("/:id", deleteApplication);

module.exports = router;