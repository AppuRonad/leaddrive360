const mongoose = require("mongoose");

const leadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: String,
    phone: String,
    source: String,
    carInterest: String,

    status: {
      type: String,
      default: "New",
      enum: ["New", "Contacted", "Qualified", "Converted", "Lost"]
    },

    score: {
      type: Number,
      default: 0
    },

    assignedTo: {
      type: String,
      default: "Unassigned"
    },

    budget: String,
    location: String,

    followUpDate: Date,

    priority: {
      type: String,
      default: "Medium",
      enum: ["Low", "Medium", "High"]
    },

    notes: String
  },
  { timestamps: true }
);

module.exports = mongoose.model("Lead", leadSchema);