
const { body, query } = require("express-validator");

// Registration validation
const validateRegister = [
  body("name")
    .trim()
    .notEmpty().withMessage("Name is required")
    .isLength({ min: 2, max: 50 })
    .withMessage("Name must contain 2 to 50 characters"),

  body("email")
    .trim()
    .isEmail().withMessage("Enter a valid email address")
    .normalizeEmail(),

  body("password")
    .isLength({ min: 8 })
    .withMessage("Password must contain at least 8 characters")
];

// Login validation
const validateLogin = [
  body("email")
    .trim()
    .isEmail().withMessage("Enter a valid email address")
    .normalizeEmail(),

  body("password")
    .notEmpty().withMessage("Password is required")
];

// Create application validation
const validateApplication = [
  body("company")
    .trim()
    .notEmpty().withMessage("Company name is required")
    .isLength({ max: 100 })
    .withMessage("Company name cannot exceed 100 characters"),

  body("role")
    .trim()
    .notEmpty().withMessage("Job role is required")
    .isLength({ max: 100 })
    .withMessage("Job role cannot exceed 100 characters"),

  body("location")
    .optional()
    .isString().withMessage("Location must be text")
    .trim()
    .isLength({ max: 100 })
    .withMessage("Location cannot exceed 100 characters"),

  body("jobType")
    .optional()
    .isIn(["Full-time", "Internship", "Part-time", "Contract"])
    .withMessage("Invalid job type"),

  body("status")
    .optional()
    .isIn(["Applied", "Interview", "Selected", "Rejected"])
    .withMessage("Invalid application status"),

  body("appliedDate")
    .optional()
    .isISO8601()
    .withMessage("Enter a valid application date"),

  body("interviewDate")
    .optional()
    .custom((value) => {
      return value === null ||
        value === "" ||
        !isNaN(Date.parse(value));
    })
    .withMessage("Enter a valid interview date"),

  body("jobUrl")
    .optional({ checkFalsy: true })
    .isURL({ require_protocol: true })
    .withMessage("Enter a valid job URL"),

  body("notes")
    .optional()
    .isString()
    .withMessage("Notes must be text")
    .isLength({ max: 1000 })
    .withMessage("Notes cannot exceed 1000 characters")
];

// Update application validation
const validateApplicationUpdate = [
  body("company")
    .optional()
    .trim()
    .notEmpty().withMessage("Company name cannot be empty")
    .isLength({ max: 100 })
    .withMessage("Company name cannot exceed 100 characters"),

  body("role")
    .optional()
    .trim()
    .notEmpty().withMessage("Job role cannot be empty")
    .isLength({ max: 100 })
    .withMessage("Job role cannot exceed 100 characters"),

  body("location")
    .optional()
    .isString()
    .withMessage("Location must be text")
    .isLength({ max: 100 })
    .withMessage("Location cannot exceed 100 characters"),

  body("jobType")
    .optional()
    .isIn(["Full-time", "Internship", "Part-time", "Contract"])
    .withMessage("Invalid job type"),

  body("status")
    .optional()
    .isIn(["Applied", "Interview", "Selected", "Rejected"])
    .withMessage("Invalid application status"),

  body("appliedDate")
    .optional()
    .isISO8601()
    .withMessage("Enter a valid application date"),

  body("interviewDate")
    .optional()
    .custom((value) => {
      return value === null ||
        value === "" ||
        !isNaN(Date.parse(value));
    })
    .withMessage("Enter a valid interview date"),

  body("jobUrl")
    .optional({ checkFalsy: true })
    .isURL({ require_protocol: true })
    .withMessage("Enter a valid job URL"),

  body("notes")
    .optional()
    .isString()
    .withMessage("Notes must be text")
    .isLength({ max: 1000 })
    .withMessage("Notes cannot exceed 1000 characters")
];

// Search and filter validation
const validateApplicationQuery = [
  query("status")
    .optional()
    .isIn(["Applied", "Interview", "Selected", "Rejected"])
    .withMessage("Invalid application status"),

  query("jobType")
    .optional()
    .isIn(["Full-time", "Internship", "Part-time", "Contract"])
    .withMessage("Invalid job type"),

  query("search")
    .optional()
    .isString()
    .withMessage("Search must be text")
    .isLength({ max: 100 })
    .withMessage("Search cannot exceed 100 characters")
];

module.exports = {
  validateRegister,
  validateLogin,
  validateApplication,
  validateApplicationUpdate,
  validateApplicationQuery
};
