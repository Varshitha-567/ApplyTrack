
import {
  Building2,
  MapPin,
  CalendarDays,
  ExternalLink,
  Pencil,
  Trash2,
} from "lucide-react";

function ApplicationCard({ application, onEdit, onDelete }) {
  const statusClass = application.status.toLowerCase();

  const formattedDate = application.appliedDate
    ? new Date(application.appliedDate).toLocaleDateString("en-IN")
    : "Not specified";

  return (
    <div className="application-card">
      <div className="application-card-top">
        <div className="company-icon">
          <Building2 size={23} />
        </div>

        <span className={`status-badge ${statusClass}`}>
          {application.status}
        </span>
      </div>

      <h3>{application.role}</h3>

      <p className="company-name">{application.company}</p>

      <div className="application-meta">
        <span>
          <MapPin size={15} />
          {application.location || "Location not specified"}
        </span>

        <span>
          <CalendarDays size={15} />
          Applied {formattedDate}
        </span>
      </div>

      <div className="application-card-footer">
        <span className="job-type">{application.jobType}</span>

        <div className="application-actions">
          {application.jobUrl && (
            <a
              href={application.jobUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-action"
              aria-label="Open job posting"
              title="Open job posting"
            >
              <ExternalLink size={17} />
            </a>
          )}

          <button
            type="button"
            className="icon-action"
            onClick={() => onEdit(application)}
            aria-label="Edit application"
            title="Edit application"
          >
            <Pencil size={17} />
          </button>

          <button
            type="button"
            className="icon-action delete-action"
            onClick={() => onDelete(application)}
            aria-label="Delete application"
            title="Delete application"
          >
            <Trash2 size={17} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ApplicationCard;
