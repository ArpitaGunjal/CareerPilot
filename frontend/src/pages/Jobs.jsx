import { useState, useEffect } from "react";

import {
    Plus,
    Search,
    BriefcaseBusiness,
    Send,
    CalendarDays,
    CheckCircle,
    ClipboardList
} from "lucide-react";

import DashboardLayout from "../components/DashboardLayout";
import StatCard from "../components/StatCard";
import JobForm from "../components/JobForm";
import JobCard from "../components/JobCard";

import {
    getJobs,
    createJob,
    updateJob,
    deleteJob
} from "../services/jobService";

import "./Jobs.css";

function Jobs() {

    const [jobs, setJobs] = useState([]);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");

    const [showForm, setShowForm] = useState(false);
    const [editingJob, setEditingJob] = useState(null);


    // Fetch applications

    const fetchJobs = async () => {

        try {

            setLoading(true);
            setError("");

            const data = await getJobs();

            setJobs(data.jobs);

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Failed to load applications."
            );

        } finally {

            setLoading(false);
        }
    };


    // Load applications when page opens

    useEffect(() => {

        fetchJobs();

    }, []);


    // Open add form

    const handleAdd = () => {

        setEditingJob(null);
        setError("");
        setSuccess("");
        setShowForm(true);
    };


    // Open edit form

    const handleEdit = (job) => {

        setEditingJob(job);
        setError("");
        setSuccess("");
        setShowForm(true);
    };


    // Close form

    const handleClose = () => {

        if (saving) return;

        setShowForm(false);
        setEditingJob(null);
    };


    // Create or update application

    const handleSave = async (formData) => {

        try {

            setSaving(true);
            setError("");
            setSuccess("");

            if (editingJob) {

                const data = await updateJob(
                    editingJob._id,
                    formData
                );

                setJobs(prev =>
                    prev.map(job =>
                        job._id === editingJob._id
                            ? data.job
                            : job
                    )
                );

                setSuccess("Application updated successfully!");

            } else {

                const data = await createJob(formData);

                setJobs(prev => [data.job, ...prev]);

                setSuccess("Application added successfully!");
            }

            setShowForm(false);
            setEditingJob(null);

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Failed to save application."
            );

        } finally {

            setSaving(false);
        }
    };


    // Delete application

    const handleDelete = async (job) => {

        const confirmed = window.confirm(
            `Delete application for ${job.position} at ${job.company}?`
        );

        if (!confirmed) return;

        try {

            setError("");
            setSuccess("");

            await deleteJob(job._id);

            setJobs(prev =>
                prev.filter(item => item._id !== job._id)
            );

            setSuccess("Application deleted successfully!");

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Failed to delete application."
            );
        }
    };


    // Search and filter

    const filteredJobs = jobs.filter(job => {

        const query = search.trim().toLowerCase();

        const matchesSearch =
            job.company.toLowerCase().includes(query) ||
            job.position.toLowerCase().includes(query) ||
            (job.location || "").toLowerCase().includes(query);

        const matchesStatus =
            statusFilter === "All" ||
            job.status === statusFilter;

        return matchesSearch && matchesStatus;
    });


    // Statistics

    const stats = [
        {
            title: "Total Applications",
            value: jobs.length,
            icon: BriefcaseBusiness,
            color: "#635bdb",
            background: "#eeecff",
            description: "All tracked applications"
        },
        {
            title: "Applied",
            value: jobs.filter(
                job => job.status === "Applied"
            ).length,
            icon: Send,
            color: "#2563eb",
            background: "#eff6ff",
            description: "Applications awaiting progress"
        },
        {
            title: "Interview",
            value: jobs.filter(
                job => job.status === "Interview"
            ).length,
            icon: CalendarDays,
            color: "#d97706",
            background: "#fffbeb",
            description: "Interview stage"
        },
        {
            title: "Selected",
            value: jobs.filter(
                job => job.status === "Selected"
            ).length,
            icon: CheckCircle,
            color: "#059669",
            background: "#ecfdf5",
            description: "Successful applications"
        }
    ];


    return (
        <DashboardLayout
            title="Job Tracker"
            subtitle="Manage and track your job applications"
        >

            <div className="jobs-page">

                <div className="jobs-page-heading">

                    <div>
                        <h2>My Applications</h2>

                        <p>
                            Stay organized throughout your job search.
                        </p>
                    </div>

                    <button
                        className="job-primary-btn"
                        onClick={handleAdd}
                        disabled={loading}
                    >
                        <Plus size={19} />
                        Add Job
                    </button>

                </div>


                {/* Statistics */}

                <div className="stats-grid jobs-stats">

                    {stats.map(stat => (
                        <StatCard
                            key={stat.title}
                            {...stat}
                            value={loading ? "—" : stat.value}
                        />
                    ))}

                </div>


                {/* Messages */}

                {error && (
                    <div className="error-message" role="alert">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="success-message" role="status">
                        {success}
                    </div>
                )}


                {/* Search and filters */}

                <div className="jobs-toolbar">

                    <div className="job-search">

                        <Search size={19} />

                        <input
                            type="text"
                            aria-label="Search applications"
                            placeholder="Search company, role or location..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />

                    </div>

                    <select
                        className="job-filter"
                        aria-label="Filter by status"
                        value={statusFilter}
                        onChange={e => setStatusFilter(e.target.value)}
                    >
                        <option value="All">All Statuses</option>
                        <option>Saved</option>
                        <option>Applied</option>
                        <option>Assessment</option>
                        <option>Interview</option>
                        <option>Selected</option>
                        <option>Rejected</option>
                    </select>

                </div>


                {/* Applications */}

                {loading ? (

                    <div className="jobs-empty">
                        <div className="loading-spinner" />
                        <p>Loading applications...</p>
                    </div>

                ) : filteredJobs.length === 0 ? (

                    <div className="jobs-empty">

                        <ClipboardList size={48} />

                        <h3>
                            {error
                                ? "Unable to display applications"
                                : jobs.length === 0
                                    ? "No applications yet"
                                    : "No matching applications"}
                        </h3>

                        <p>
                            {error
                                ? "Please try loading your applications again."
                                : jobs.length === 0
                                    ? "Add your first job application to get started."
                                    : "Try changing your search or filter."}
                        </p>

                        {error ? (

                            <button
                                className="job-primary-btn"
                                onClick={fetchJobs}
                            >
                                Try Again
                            </button>

                        ) : jobs.length === 0 && (

                            <button
                                className="job-primary-btn"
                                onClick={handleAdd}
                            >
                                <Plus size={18} />
                                Add Application
                            </button>
                        )}

                    </div>

                ) : (

                    <>

                        <p className="jobs-result-count">
                            Showing {filteredJobs.length} of {jobs.length}
                            {" "}applications
                        </p>

                        <div className="jobs-grid">

                            {filteredJobs.map(job => (

                                <JobCard
                                    key={job._id}
                                    job={job}
                                    onEdit={handleEdit}
                                    onDelete={handleDelete}
                                />

                            ))}

                        </div>

                    </>
                )}


                {/* Add / Edit form */}

                {showForm && (

                    <>

                        <JobForm
                            job={editingJob}
                            onSubmit={handleSave}
                            onClose={handleClose}
                            saving={saving}
                        />

                        {error && (
                            <div className="job-modal-error" role="alert">
                                {error}
                            </div>
                        )}

                    </>
                )}

            </div>

        </DashboardLayout>
    );
}

export default Jobs;