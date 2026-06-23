const Invoice = require("../models/Invoice");

// CREATE INVOICE
const createInvoice = async (req, res) => {
  try {
    const { title, client, items, total, status } = req.body;

    if (!title || !client || !items || !total) {
      return res.status(400).json({
        message: "Missing required fields",
      });
    }

    const invoice = await Invoice.create({
      user: req.user._id,
      title,
      client,
      items,
      total,
      status: status || "pending",
    });

    res.status(201).json(invoice);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET ALL INVOICES
const getInvoices = async (req, res) => {
  try {
    const invoices = await Invoice.find({ user: req.user._id }).sort({
      createdAt: -1,
    });

    res.json(invoices);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET STATS (DASHBOARD)
const getInvoiceStats = async (req, res) => {
  try {
    const invoices = await Invoice.find({ user: req.user._id });

    const totalRevenue = invoices.reduce(
      (sum, inv) => sum + inv.total,
      0
    );

    const paid = invoices.filter((i) => i.status === "paid").length;
    const pending = invoices.filter((i) => i.status === "pending").length;

    res.json({
      totalInvoices: invoices.length,
      totalRevenue,
      paid,
      pending,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const getInvoiceById = async (req, res) => {
  try {
    const invoice = await Invoice.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!invoice) {
      return res.status(404).json({ message: "Invoice not found" });
    }

    res.json(invoice);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createInvoice,
  getInvoices,
  getInvoiceStats,
  getInvoiceById

};