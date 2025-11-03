import express from "express";
import Invoice from "../models/Invoice.js";
import Client from "../models/Client.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/summary", authMiddleware, async (req, res) => {
  try {
    const invoices = await Invoice.find({ user: req.user.id });

    const totalInvoices = invoices.length;
    const totalRevenue = invoices
      .filter(inv => inv.balance <= 0)
      .reduce((sum, inv) => sum + inv.total, 0);

    const unpaidInvoices = invoices.filter(inv => inv.balance > 0).length;

    // Get top 3 clients by total invoice amount
    const clientTotals = {};
    invoices.forEach(inv => {
      if (!clientTotals[inv.clientName]) clientTotals[inv.clientName] = 0;
      clientTotals[inv.clientName] += inv.total;
    });
    const topClients = Object.entries(clientTotals)
      .map(([name, total]) => ({ name, total }))
      .sort((a, b) => b.total - a.total)
      .slice(0, 3);

    // Get recent 5 invoices
    const recentInvoices = await Invoice.find({ user: req.user.id })
      .sort({ date: -1 })
      .limit(5);

    res.json({
      totalInvoices,
      totalRevenue,
      unpaidInvoices,
      topClients,
      recentInvoices,
    });
  } catch (err) {
    console.error("Dashboard summary error:", err);
    res.status(500).json({ message: "Server error fetching dashboard data" });
  }
});

export default router;
