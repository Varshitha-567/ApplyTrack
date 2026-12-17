
const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    company: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
      maxlength: [100, "Company name cannot exceed 100 characters"]
    },

    role: {
      type: String,
      required: [true, "Job role is required"],
      trim: true,
      maxlength: [100, "Job role cannot exceed 100 characters"]
    },

    location: {
      type: String,
      trim: true,
      default: "Not specified",
      maxlength: [100, "Location cannot exceed 100 characters"]
    },

    jobType: {
      type: String,
      enum: ["Full-time", "Internship", "Part-time", "Contract"],
      default: "Full-time"
    },

    status: {
      type: String,
      enum: ["Applied", "Interview", "Selected", "Rejected"],
      default: "Applied"
    },

    appliedDate: {
      type: Date,
      default: Date.now
    },

    interviewDate: {
      type: Date,
      default: null
    },

    jobUrl: {
      type: String,
      trim: true,
      default: ""
    },

    notes: {
      type: String,
      trim: true,
      maxlength: [1000, "Notes cannot exceed 1000 characters"],
      default: ""
    }
  },
  {
    timestamps: true
  }
);

// Helps retrieve applications belonging to a user efficiently.
applicationSchema.index({ user: 1, createdAt: -1 });

const Application = mongoose.model("Application", applicationSchema);

module.exports = Application;
