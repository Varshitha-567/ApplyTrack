
const mongoose = require("mongoose");
const Application = require("../models/Application");

// Create a new job application
const createApplication = async (req, res, next) => {
  try {
    const {
      company,
      role,
      location,
      jobType,
      status,
      appliedDate,
      interviewDate,
      jobUrl,
      notes
    } = req.body;

    if (!company || !company.trim() || !role || !role.trim()) {
      return res.status(400).json({
        success: false,
        message: "Company and job role are required"
      });
    }

    const application = await Application.create({
      user: req.user._id,
      company,
      role,
      location,
      jobType,
      status,
      appliedDate,
      interviewDate,
      jobUrl,
      notes
    });

    return res.status(201).json({
      success: true,
      message: "Job application created successfully",
      application
    });
  } catch (error) {
    next(error);
  }
};

// Get all applications belonging to the logged-in user
const getApplications = async (req, res, next) => {
  try {
    const { search, status, jobType } = req.query;

    // Always restrict results to the authenticated user
    const filter = {
      user: req.user._id
    };

    if (status) {
      filter.status = status;
    }

    if (jobType) {
      filter.jobType = jobType;
    }

    if (search && search.trim()) {
      const escapedSearch = search.trim().replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      filter.$or = [
        { company: { $regex: escapedSearch, $options: "i" } },
        { role: { $regex: escapedSearch, $options: "i" } },
        { location: { $regex: escapedSearch, $options: "i" } }
      ];
    }

    const applications = await Application.find(filter)
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: applications.length,
      applications
    });
  } catch (error) {
    next(error);
  }
};

// Get one application
const getApplicationById = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID"
      });
    }

    const application = await Application.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found"
      });
    }

    return res.status(200).json({
      success: true,
      application
    });
  } catch (error) {
    next(error);
  }
};

// Update an application
const updateApplication = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID"
      });
    }

    // Only allow these fields to be updated.
    // The user field can never be changed through this endpoint.
    const allowedFields = [
      "company",
      "role",
      "location",
      "jobType",
      "status",
      "appliedDate",
      "interviewDate",
      "jobUrl",
      "notes"
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updates[field] = req.body[field];
      }
    }

    if (
      Object.prototype.hasOwnProperty.call(updates, "company") &&
      (typeof updates.company !== "string" || !updates.company.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Company name cannot be empty"
      });
    }

    if (
      Object.prototype.hasOwnProperty.call(updates, "role") &&
      (typeof updates.role !== "string" || !updates.role.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Job role cannot be empty"
      });
    }

    const application = await Application.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user._id
      },
      updates,
      {
        new: true,
        runValidators: true
      }
    );

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Application updated successfully",
      application
    });
  } catch (error) {
    next(error);
  }
};

// Delete an application
const deleteApplication = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID"
      });
    }

    const application = await Application.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Application deleted successfully"
    });
  } catch (error) {
    next(error);
  }
};


// Get dashboard statistics for the logged-in user
const getDashboardStats = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const [
      total,
      applied,
      interviews,
      selected,
      rejected
    ] = await Promise.all([
      Application.countDocuments({ user: userId }),
      Application.countDocuments({ user: userId, status: "Applied" }),
      Application.countDocuments({ user: userId, status: "Interview" }),
      Application.countDocuments({ user: userId, status: "Selected" }),
      Application.countDocuments({ user: userId, status: "Rejected" })
    ]);

    const successRate =
      total === 0 ? 0 : Number(((selected / total) * 100).toFixed(1));

    res.status(200).json({
      success: true,
      stats: {
        total,
        applied,
        interviews,
        selected,
        rejected,
        successRate
      }
    });
  } catch (error) {
    next(error);
  }
};


module.exports = {
  createApplication,
  getApplications,
  getApplicationById,
  updateApplication,
  deleteApplication,
  getDashboardStats
};
