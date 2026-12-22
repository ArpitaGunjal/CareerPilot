import express from "express";

import {
    createJob,
    getJobs,
    updateJob,
    deleteJob
} from "../controllers/jobController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Protect all job routes
router.use(protect);

router.route("/")
    .get(getJobs)
    .post(createJob);

router.route("/:id")
    .put(updateJob)
    .delete(deleteJob);

export default router;