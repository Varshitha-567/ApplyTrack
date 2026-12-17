
import { useEffect, useState } from "react";
import { X } from "lucide-react";

const initialForm = {
  company: "",
  role: "",
  location: "",
  jobType: "Full-time",
  status: "Applied",
  appliedDate: new Date().toISOString().split("T")[0],
  interviewDate: "",
  jobUrl: "",
  notes: "",
};

function ApplicationForm({
  isOpen,
  onClose,
  onSubmit,
  application,
  saving,
  error,
}) {
  const [formData, setFormData] = useState(initialForm);

  useEffect(() => {
    if (application) {
      setFormData({
        company: application.company || "",
        role: application.role || "",
        location: application.location || "",
        jobType: application.jobType || "Full-time",
        status: application.status || "Applied",
        appliedDate: application.appliedDate
          ? application.appliedDate.slice(0, 10)
          : initialForm.appliedDate,
        interviewDate: application.interviewDate
          ? application.interviewDate.slice(0, 10)
          : "",
        jobUrl: application.jobUrl || "",
        notes: application.notes || "",
      });
    } else {
      setFormData(initialForm);
    }
  }, [application, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  const payload = {
    ...formData,
    interviewDate: formData.interviewDate || null,
    jobUrl: formData.jobUrl.trim(),
  };

  await onSubmit(payload);
};

  return (
    <div className="modal-overlay">
      <div className="application-modal">
        <div className="modal-header">
          <div>
            <h2>{application ? "Edit Application" : "Add Application"}</h2>
            <p>Enter the job application details below.</p>
          </div>

          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close form"
          >
            <X size={22} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="application-form-grid">
            <div className="form-group">
              <label htmlFor="company">Company *</label>
              <input
                id="company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="e.g. Google"
                maxLength={100}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="role">Job Role *</label>
              <input
                id="role"
                name="role"
                value={formData.role}
                onChange={handleChange}
                placeholder="e.g. Software Engineer Intern"
                maxLength={100}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="location">Location</label>
              <input
                id="location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g. Hyderabad"
                maxLength={100}
              />
            </div>

            <div className="form-group">
              <label htmlFor="jobType">Job Type</label>
              <select
                id="jobType"
                name="jobType"
                value={formData.jobType}
                onChange={handleChange}
              >
                <option>Full-time</option>
                <option>Internship</option>
                <option>Part-time</option>
                <option>Contract</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="status">Application Status</label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option>Applied</option>
                <option>Interview</option>
                <option>Selected</option>
                <option>Rejected</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="appliedDate">Applied Date *</label>
              <input
                id="appliedDate"
                type="date"
                name="appliedDate"
                value={formData.appliedDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="interviewDate">Interview Date</label>
              <input
                id="interviewDate"
                type="date"
                name="interviewDate"
                value={formData.interviewDate}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="jobUrl">Job Posting URL</label>
              <input
                id="jobUrl"
                type="url"
                name="jobUrl"
                value={formData.jobUrl}
                onChange={handleChange}
                placeholder="https://example.com/job"
              />
            </div>

            <div className="form-group full-width">
              <label htmlFor="notes">Notes</label>
              <textarea
                id="notes"
                name="notes"
                rows="3"
                maxLength={1000}
                value={formData.notes}
                onChange={handleChange}
                placeholder="Add interview details, recruiter contact, etc."
              />
            </div>
          </div>

{error && <p className="form-error">{error}</p>}

          <div className="modal-actions">
            <button
              type="button"
              className="cancel-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
  type="submit"
  className="auth-button"
  disabled={saving}
>
  {saving
    ? "Saving..."
    : application
      ? "Save Changes"
      : "Add Application"}
</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ApplicationForm;
