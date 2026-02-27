const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const Lead = require("../models/Lead");

/* =====================================================
   GET ALL LEADS
===================================================== */
router.get("/", async (req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 });
    res.json(leads);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* =====================================================
   CREATE NEW LEAD (WITH AUTO SCORING)
===================================================== */
router.post("/", async (req, res) => {
  try {
    let score = 0;

    if (req.body.source === "Google") score += 20;
    if (req.body.carInterest?.includes("SUV")) score += 15;
    if (req.body.notes?.toLowerCase().includes("urgent")) score += 25;

    const lead = new Lead({
      ...req.body,
      score
    });

    const savedLead = await lead.save();
    res.status(201).json(savedLead);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/* =====================================================
   ANALYTICS SUMMARY
===================================================== */
router.get("/analytics/summary", async (req, res) => {
  try {
    const totalLeads = await Lead.countDocuments();

    const statusData = await Lead.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } }
    ]);

    const sourceData = await Lead.aggregate([
      { $group: { _id: "$source", count: { $sum: 1 } } }
    ]);

    const convertedCount = await Lead.countDocuments({
      status: "Converted"
    });

    const conversionRate =
      totalLeads === 0
        ? 0
        : ((convertedCount / totalLeads) * 100).toFixed(2);

    res.json({
      totalLeads,
      conversionRate,
      statusData,
      sourceData
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* =====================================================
   UPDATE LEAD
===================================================== */
router.put("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid ID format" });
    }

    const updatedLead = await Lead.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedLead) {
      return res.status(404).json({ message: "Lead not found" });
    }

    res.json(updatedLead);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/* =====================================================
   DELETE LEAD
===================================================== */
router.delete("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid ID format" });
    }

    const deletedLead = await Lead.findByIdAndDelete(req.params.id);

    if (!deletedLead) {
      return res.status(404).json({ message: "Lead not found" });
    }

    res.json({ message: "Lead deleted successfully" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;