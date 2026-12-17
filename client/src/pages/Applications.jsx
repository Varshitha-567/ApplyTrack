
import { useEffect, useState } from "react";
import { Plus, Search, BriefcaseBusiness } from "lucide-react";

import api from "../services/api";

import ApplicationForm from "../components/applications/ApplicationForm";
import ApplicationCard from "../components/applications/ApplicationCard";

function Applications() {
  const [applications, setApplications] = useState([]);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingApplication, setEditingApplication] = useState(null);

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [jobTypeFilter, setJobTypeFilter] = useState("All");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [formError, setFormError] = useState("");

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  // Fetch applications from backend
  const fetchApplications = async () => {
    try {
      setLoading(true);
      setError("");

      const params = {};

      if (debouncedSearch) {
        params.search = debouncedSearch;
      }

      if (statusFilter !== "All") {
        params.status = statusFilter;
      }

      if (jobTypeFilter !== "All") {
        params.jobType = jobTypeFilter;
      }

      const response = await api.get("/applications", { params });

      setApplications(response.data.applications || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load applications. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Fetch whenever search or filters change
  useEffect(() => {
    fetchApplications();
  }, [debouncedSearch, statusFilter, jobTypeFilter]);

  // Add or update application
  const handleSubmit = async (formData) => {
    try {
      setSaving(true);
      setFormError("");

      if (editingApplication) {
        await api.put(
          `/applications/${editingApplication._id}`,
          formData
        );
      } else {
        await api.post("/applications", formData);
      }

      setIsFormOpen(false);
      setEditingApplication(null);

      await fetchApplications();
    } catch (err) {
      setFormError(
        err.response?.data?.message ||
        err.response?.data?.errors?.map((item) => item.message).join(", ") ||
        "Unable to save application. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  // Edit application
  const handleEdit = (application) => {
    setEditingApplication(application);
    setFormError("");
    setIsFormOpen(true);
  };

  // Delete application
  const handleDelete = async (application) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete the application at ${application.company}?`
    );

    if (!confirmed) return;

    try {
      setError("");

      await api.delete(`/applications/${application._id}`);

      await fetchApplications();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to delete application. Please try again."
      );
    }
  };

  const openAddForm = () => {
    setEditingApplication(null);
    setFormError("");
    setIsFormOpen(true);
  };

  const closeForm = () => {
    if (saving) return;

    setIsFormOpen(false);
    setEditingApplication(null);
    setFormError("");
  };

  return (
    <div>
      <div className="page-heading applications-heading">
        <div>
          <h1>My Applications</h1>
          <p>Track and manage your job opportunities.</p>
        </div>

        <button className="add-button" onClick={openAddForm}>
          <Plus size={19} />
          Add Application
        </button>
      </div>

      <div className="application-filters">
        <div className="search-box">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search company, role or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Selected">Selected</option>
          <option value="Rejected">Rejected</option>
        </select>

        <select
          value={jobTypeFilter}
          onChange={(e) => setJobTypeFilter(e.target.value)}
        >
          <option value="All">All Job Types</option>
          <option value="Full-time">Full-time</option>
          <option value="Internship">Internship</option>
          <option value="Part-time">Part-time</option>
          <option value="Contract">Contract</option>
        </select>
      </div>

      {error && (
        <div className="form-error">
          {error}
          <button onClick={fetchApplications}>
            Retry
          </button>
        </div>
      )}

      <div className="application-results">
        <p>
          Showing <strong>{applications.length}</strong> applications
        </p>
      </div>

      {loading ? (
        <div className="empty-state">
          <div className="loader"></div>
          <p>Loading applications...</p>
        </div>
      ) : applications.length > 0 ? (
        <div className="applications-grid">
          {applications.map((application) => (
            <ApplicationCard
              key={application._id}
              application={application}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <BriefcaseBusiness size={45} />

          <h2>No applications found</h2>

          <p>
            {search || statusFilter !== "All" || jobTypeFilter !== "All"
              ? "Try changing your search or filters."
              : "Start by adding your first job application."}
          </p>

          {!search &&
            statusFilter === "All" &&
            jobTypeFilter === "All" && (
              <button className="add-button" onClick={openAddForm}>
                <Plus size={18} />
                Add Your First Application
              </button>
            )}
        </div>
      )}

      <ApplicationForm
        isOpen={isFormOpen}
        onClose={closeForm}
        onSubmit={handleSubmit}
        application={editingApplication}
        saving={saving}
        error={formError}
      />
    </div>
  );
}

export default Applications;
