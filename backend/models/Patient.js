
const mongoose = require("mongoose");
const patientSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    phone: {
      type: String,
      required: true,
      trim: true
    },
    dateOfBirth: {
      type: Date
    },
    gender: {
      type: String,
      enum: ["Male", "Female", "Other"]
    },
    address: {
      type: String,
      trim: true
    },
    clinic_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Clinic",
      required: true
    },
    branch_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Branch",
      required: true
    }
  },
  {
    timestamps: true
  }
);
module.exports = mongoose.model("Patient", patientSchema);
