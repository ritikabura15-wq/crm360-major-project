const express = require("express");

const router = express.Router();

const Lead = require("../models/Lead");
const Customer = require("../models/Customer");

// ================= ACTIVE LEADS & CLOSED DEALS COUNT =================
router.get("/count", async (req, res) => {
  try {
    const totalLeads = await Lead.countDocuments({
      status: { $ne: "Lost" },
    });

    const closedDeals = await Lead.countDocuments({
      status: "Won",
    });

    res.status(200).json({
      totalLeads,
      closedDeals,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: error.message,
    });
  }
});

// ================= ADD LEAD =================
router.post("/", async (req, res) => {
  try {
    const lead = await Lead.create(req.body);

    res.status(201).json({
      message: "Lead Added Successfully",
      lead,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: error.message,
    });
  }
});

// ================= GET ALL LEADS =================
router.get("/", async (req, res) => {
  try {
    const leads = await Lead.find().sort({
      createdAt: -1,
    });

    res.status(200).json(leads);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: error.message,
    });
  }
});

// ================= CONVERT LEAD TO CUSTOMER =================
router.post("/convert/:id", async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);

    if (!lead) {
      return res.status(404).json({
        message: "Lead Not Found",
      });
    }

    const existingCustomer = await Customer.findOne({
      email: lead.email,
    });

    if (existingCustomer) {
      return res.status(400).json({
        message: "Customer Already Exists",
      });
    }

    const customer = new Customer({
      name: lead.name,
      email: lead.email,
      phone: lead.phone,
      company: lead.company,
      address: "",
    });

    await customer.save();

    await Lead.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Lead Converted Successfully",
    });
  } catch (error) {
    console.error("Convert Error:", error);

    res.status(500).json({
      message: error.message,
    });
  }
});

// ================= DELETE LEAD =================
router.delete("/:id", async (req, res) => {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);

    if (!lead) {
      return res.status(404).json({
        message: "Lead Not Found",
      });
    }

    res.status(200).json({
      message: "Lead Deleted Successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;