import mongoose from "mongoose";
import Job from "../models/Job.js";

// Extract only allowed fields
const getJobData = (body = {}) => {
    const allowedFields = [
        "company",
        "position",
        "location",
        "jobType",
        "status",
        "applicationDate",
        "jobLink",
        "notes"
    ];

    const data = {};

    for (const field of allowedFields) {
        if (body[field] !== undefined) {
            data[field] = body[field];
        }
    }

    if (data.jobLink) {
        const url = new URL(data.jobLink);

        if (!["http:", "https:"].includes(url.protocol)) {
            throw new Error("Invalid job link");
        }
    }

    return data;
};

// Handle controller errors
const handleError = (res, error) => {

    if (
        error.name === "ValidationError" ||
        error.name === "CastError" ||
        error.message === "Invalid job link" ||
        error.code === "ERR_INVALID_URL"
    ) {
        return res.status(400).json({
            success: false,
            message: "Please enter valid job details."
        });
    }

    console.error(error.message);

    return res.status(500).json({
        success: false,
        message: "Internal server error."
    });
};


// CREATE JOB

export const createJob = async (req, res) => {

    try {

        const data = getJobData(req.body);

        const job = await Job.create({
            ...data,
            user: req.user._id
        });

        return res.status(201).json({
            success: true,
            message: "Job added successfully!",
            job
        });

    } catch (error) {

        return handleError(res, error);
    }
};


// GET ALL JOBS

export const getJobs = async (req, res) => {

    try {

        const jobs = await Job.find({
            user: req.user._id
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: jobs.length,
            jobs
        });

    } catch (error) {

        return handleError(res, error);
    }
};


// UPDATE JOB

export const updateJob = async (req, res) => {

    try {

        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid job ID."
            });
        }

        const data = getJobData(req.body);

        const job = await Job.findOneAndUpdate(
            {
                _id: id,
                user: req.user._id
            },
            {
                $set: data
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Job updated successfully!",
            job
        });

    } catch (error) {

        return handleError(res, error);
    }
};


// DELETE JOB

export const deleteJob = async (req, res) => {

    try {

        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid job ID."
            });
        }

        const job = await Job.findOneAndDelete({
            _id: id,
            user: req.user._id
        });

        if (!job) {
            return res.status(404).json({
                success: false,
                message: "Job not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Job deleted successfully!"
        });

    } catch (error) {

        return handleError(res, error);
    }
};