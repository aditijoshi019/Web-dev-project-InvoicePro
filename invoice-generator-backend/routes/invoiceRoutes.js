// routes/invoiceRoutes.js
import express from "express";
import Invoice from "../models/Invoice.js";
import authMiddleware from "../middleware/authMiddleware.js";
import { createInvoice, getInvoices, getInvoiceById, generateInvoicePDF } from "../controllers/invoiceController.js";

const router = express.Router();

router.post("/", authMiddleware, createInvoice);
router.get("/", authMiddleware, getInvoices);
router.get("/:id", authMiddleware, getInvoiceById);
router.get("/:id/pdf", authMiddleware, generateInvoicePDF);

router.get("/stats", authMiddleware, async (req, res) => {
    try {
      const invoices = await Invoice.find({ userId: req.user.id });
  
      const totalInvoices = invoices.length;
      const totalRevenue = invoices.reduce((acc, inv) => acc + inv.total, 0);
      const unpaid = invoices.filter((inv) => inv.balance > 0).length;
  
      res.json({ totalInvoices, totalRevenue, unpaid });
    } catch (err) {
      res.status(500).json({ message: "Failed to fetch stats" });
    }
  });
  

export default router;
