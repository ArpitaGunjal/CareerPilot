import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import jobRoutes from "./routes/jobRoutes.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(cookieParser());

// Authentication routes
app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes);

// Root route
app.get("/", (req, res) => {
    res.send("CareerPilot Backend is running!");
});

// Health API
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "CareerPilot API is working!"
    });
});

// Connect database and start server
const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();