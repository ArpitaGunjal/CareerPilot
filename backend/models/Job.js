import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true
        },

        company: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100
        },

        position: {
            type: String,
            required: true,
            trim: true,
            maxlength: 150
        },

        location: {
            type: String,
            trim: true,
            maxlength: 100,
            default: ""
        },

        jobType: {
            type: String,
            enum: [
                "Full-time",
                "Internship",
                "Part-time",
                "Contract"
            ],
            default: "Full-time"
        },

        status: {
            type: String,
            enum: [
                "Saved",
                "Applied",
                "Assessment",
                "Interview",
                "Selected",
                "Rejected"
            ],
            default: "Applied"
        },

        applicationDate: {
            type: Date,
            default: Date.now
        },

        jobLink: {
            type: String,
            trim: true,
            maxlength: 2000,
            default: ""
        },

        notes: {
            type: String,
            trim: true,
            maxlength: 2000,
            default: ""
        }
    },

    {
        timestamps: true
    }
);

const Job = mongoose.model("Job", jobSchema);

export default Job;