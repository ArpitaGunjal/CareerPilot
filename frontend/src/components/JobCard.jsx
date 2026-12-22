import {
    MapPin,
    CalendarDays,
    BriefcaseBusiness,
    Pencil,
    Trash2,
    ExternalLink
} from "lucide-react";

function JobCard({ job, onEdit, onDelete }) {

    const statusClass = job.status.toLowerCase();

    const formattedDate = job.applicationDate
        ? new Date(job.applicationDate).toLocaleDateString(
            "en-IN",
            {
                day: "numeric",
                month: "short",
                year: "numeric",
                timeZone: "UTC"
            }
        )
        : "Not specified";

    const safeLink = /^https?:\/\//i.test(job.jobLink || "")
        ? job.jobLink
        : "";

    return (
        <article className="job-card">

            <div className="job-card-header">

                <div className="company-avatar">
                    {job.company.charAt(0).toUpperCase()}
                </div>

                <div className="job-card-title">

                    <h3>{job.position}</h3>

                    <p>{job.company}</p>

                </div>

                <span className={`job-status ${statusClass}`}>
                    {job.status}
                </span>

            </div>

            <div className="job-card-details">

                <span>
                    <MapPin size={15} />
                    {job.location || "Not specified"}
                </span>

                <span>
                    <BriefcaseBusiness size={15} />
                    {job.jobType}
                </span>

                <span>
                    <CalendarDays size={15} />
                    {formattedDate}
                </span>

            </div>

            {job.notes && (
                <p className="job-notes">
                    {job.notes}
                </p>
            )}

            <div className="job-card-footer">

                {safeLink ? (

                    <a
                        href={safeLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="job-link"
                    >
                        View Job
                        <ExternalLink size={14} />
                    </a>

                ) : (

                    <span className="no-job-link">
                        No application link
                    </span>
                )}

                <div className="job-card-actions">

                    <button
                        type="button"
                        className="job-edit-btn"
                        onClick={() => onEdit(job)}
                        aria-label="Edit application"
                        title="Edit application"
                    >
                        <Pencil size={18} />
                    </button>

                    <button
                        type="button"
                        className="job-delete-btn"
                        onClick={() => onDelete(job)}
                        aria-label="Delete application"
                        title="Delete application"
                    >
                        <Trash2 size={18} />
                    </button>

                </div>

            </div>

        </article>
    );
}

export default JobCard;