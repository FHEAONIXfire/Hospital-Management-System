require("dotenv").config();

const cors = require("cors");
const express = require("express");

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (_request, response) => {
  response.status(200).json({ message: "ClinicX backend is running." });
});

app.listen(port, () => {
  console.log(`ClinicX backend listening on port ${port}.`);
});
