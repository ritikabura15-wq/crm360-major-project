const express = require("express");

const router = express.Router();

const Customer = require("../models/Customer");

// ================= CUSTOMER COUNT =================
router.get("/count", async (req, res) => {
  try {
    const totalCustomers = await Customer.countDocuments();

    res.status(200).json({
      totalCustomers,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// ================= ADD CUSTOMER =================
router.post("/", async (req, res) => {
  try {
    const customer = await Customer.create(req.body);

    res.status(201).json({
      message: "Customer Added Successfully",
      customer,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// ================= GET ALL CUSTOMERS =================
router.get("/", async (req, res) => {
  try {
    const customers = await Customer.find().sort({
      createdAt: -1,
    });

    res.status(200).json(customers);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});
// ================= UPDATE CUSTOMER =================
router.put("/:id", async (req, res) => {
  try {
    const customer = await Customer.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!customer) {
      return res.status(404).json({
        message: "Customer Not Found",
      });
    }

    res.status(200).json({
      message: "Customer Updated Successfully",
      customer,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});
// ================= DELETE CUSTOMER =================
router.delete("/:id", async (req, res) => {
  try {
    const customer = await Customer.findByIdAndDelete(req.params.id);

    if (!customer) {
      return res.status(404).json({
        message: "Customer Not Found",
      });
    }

    res.status(200).json({
      message: "Customer Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;