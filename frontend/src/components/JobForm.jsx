import { useState } from "react";
import { X } from "lucide-react";

function JobForm({ job, onSubmit, onClose, saving }) {

    const [formData, setFormData] = useState({
        company: job?.company || "",
        position: job?.position || "",
        location: job?.location || "",
        jobType: job?.jobType || "Full-time",
        status: job?.status || "Applied",
        applicationDate:
            job?.applicationDate?.slice(0, 10) ||
            new Date().toISOString().slice(0, 10),
        jobLink: job?.jobLink || "",
        notes: job?.notes || ""
    });

    const handleChange = (e) => {

        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const handleSubmit = (e) => {

        e.preventDefault();

        onSubmit({
            ...formData,
            company: formData.company.trim(),
            position: formData.position.trim()
        });
    };

    return (
        <div className="job-modal-overlay">

            <div
                className="job-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="job-form-title"
            >

                <div className="job-modal-header">

                    <h2 id="job-form-title">
                        {job ? "Edit Application" : "Add Application"}
                    </h2>

                    <button
                        type="button"
                        className="job-close-btn"
                        onClick={onClose}
                        disabled={saving}
                        aria-label="Close form"
                    >
                        <X size={22} />
                    </button>

                </div>

                <form onSubmit={handleSubmit}>

                    <div className="job-form-grid">

                        <div className="job-form-group">

                            <label htmlFor="company">
                                Company Name *
                            </label>

                            <input
                                id="company"
                                name="company"
                                placeholder="e.g. Infosys"
                                value={formData.company}
                                onChange={handleChange}
                                maxLength={100}
                                required
                            />

                        </div>

                        <div className="job-form-group">

                            <label htmlFor="position">
                                Job Position *
                            </label>

                            <input
                                id="position"
                                name="position"
                                placeholder="e.g. Software Engineer"
                                value={formData.position}
                                onChange={handleChange}
                                maxLength={150}
                                required
                            />

                        </div>

                        <div className="job-form-group">

                            <label htmlFor="location">
                                Location
                            </label>

                            <input
                                id="location"
                                name="location"
                                placeholder="e.g. Pune / Remote"
                                value={formData.location}
                                onChange={handleChange}
                                maxLength={100}
                            />

                        </div>

                        <div className="job-form-group">

                            <label htmlFor="jobType">
                                Job Type
                            </label>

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

                        <div className="job-form-group">

                            <label htmlFor="status">
                                Application Status
                            </label>

                            <select
                                id="status"
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                            >
                                <option>Saved</option>
                                <option>Applied</option>
                                <option>Assessment</option>
                                <option>Interview</option>
                                <option>Selected</option>
                                <option>Rejected</option>
                            </select>

                        </div>

                        <div className="job-form-group">

                            <label htmlFor="applicationDate">
                                Application Date
                            </label>

                            <input
                                id="applicationDate"
                                type="date"
                                name="applicationDate"
                                value={formData.applicationDate}
                                onChange={handleChange}
                                required
                            />

                        </div>

                    </div>

                    <div className="job-form-group">

                        <label htmlFor="jobLink">
                            Job Application Link
                        </label>

                        <input
                            id="jobLink"
                            type="url"
                            name="jobLink"
                            placeholder="https://company.com/careers"
                            value={formData.jobLink}
                            onChange={handleChange}
                            maxLength={2000}
                        />

                    </div>

                    <div className="job-form-group">

                        <label htmlFor="notes">
                            Notes
                        </label>

                        <textarea
                            id="notes"
                            name="notes"
                            placeholder="Interview details, deadlines, etc."
                            value={formData.notes}
                            onChange={handleChange}
                            rows={4}
                            maxLength={2000}
                        />

                    </div>

                    <div className="job-form-actions">

                        <button
                            type="button"
                            className="job-secondary-btn"
                            onClick={onClose}
                            disabled={saving}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="job-primary-btn"
                            disabled={saving}
                        >
                            {saving
                                ? "Saving..."
                                : job
                                    ? "Update Application"
                                    : "Add Application"}
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default JobForm;