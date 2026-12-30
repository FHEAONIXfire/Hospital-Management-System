
require("dotenv").config();
const express = require("express");
const cors = require("cors");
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
const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`HMS server running on port ${PORT}`);
    });
};

startServer();
