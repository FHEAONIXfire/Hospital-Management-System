
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const app = express();
const PORT = process.env.PORT || 5000;
app.use(cors());
app.use(express.json());

app.use(
    "/api/clinics",
    require("./routes/clinicRoutes")
);

app.use(
    "/api/subscriptions",
    require("./routes/subscriptionRoutes")
);

app.use(
    "/api/superadmin",
    require("./routes/superAdminRoutes")
);
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Hospital Management System API is running."
    });
});

app.get("/health", (req, res) => {
    const isDatabaseConnected = mongoose.connection.readyState === 1;

    res.status(isDatabaseConnected ? 200 : 503).json({
        status: isDatabaseConnected ? "ok" : "unavailable",
        database: isDatabaseConnected ? "connected" : "disconnected"
    });
});

const startServer = async () => {
    try {
        await connectDB();
    } catch (error) {
        console.error(`HMS server startup failed: ${error.message}`);
        process.exit(1);
    }

    app.listen(PORT, () => {
        console.log(`HMS server running on port ${PORT}`);
    });
};

startServer();
