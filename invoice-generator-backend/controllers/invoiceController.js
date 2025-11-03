// controllers/invoiceController.js
import Invoice from "../models/Invoice.js";
import PDFDocument from "pdfkit";

export const createInvoice = async (req, res) => {
  try {
    const data = req.body;
    // ensure user field matches your schema (user or userId)
    const invoice = new Invoice({
      ...data,
      user: req.user.id, // adjust if your schema uses `user` or `userId`
    });
    await invoice.save();
    return res.status(201).json(invoice);
  } catch (err) {
    console.error("🔥 Error creating invoice:", err);
    return res.status(500).json({ message: "Failed to create invoice", error: err.message });
  }
};

export const getInvoices = async (req, res) => {
  try {
    const invoices = await Invoice.find({ user: req.user.id }).sort({ createdAt: -1 });
    return res.json(invoices);
  } catch (err) {
    console.error("🔥 Error fetching invoices:", err);
    return res.status(500).json({ message: "Failed to fetch invoices" });
  }
};

export const getInvoiceById = async (req, res) => {
  try {
    const invoice = await Invoice.findOne({ _id: req.params.id, user: req.user.id });
    if (!invoice) return res.status(404).json({ message: "Invoice not found" });
    return res.json(invoice);
  } catch (err) {
    console.error("🔥 Error fetching invoice:", err);
    return res.status(500).json({ message: "Failed to fetch invoice" });
  }
};

// PDF generation endpoint
export const generateInvoicePDF = async (req, res) => {
  try {
    const invoice = await Invoice.findOne({ _id: req.params.id, user: req.user.id });
    if (!invoice) return res.status(404).json({ message: "Invoice not found" });

    // create PDF document
    const doc = new PDFDocument({ size: "A4", margin: 50 });

    // Set headers so browser treats response as a downloadable PDF
    res.setHeader("Content-Type", "application/pdf");
    const filename = `invoice-${invoice.invoiceNumber || invoice._id}.pdf`;
    // for download:
    res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);

    // Pipe PDF to response
    doc.pipe(res);

    // --- PDF content (simple but clear)
    doc.fontSize(20).text(invoice.companyName || "Company Name", { align: "left" });
    doc.moveDown(0.3);

    doc.fontSize(10).text(`Invoice #: ${invoice.invoiceNumber || ""}`, { continued: true }).text(`    Date: ${invoice.date ? new Date(invoice.date).toLocaleDateString() : ""}`);
    doc.moveDown(0.5);

    doc.fontSize(12).text("Bill To:", { underline: true });
    doc.text(invoice.clientName || "");
    if (invoice.billingAddress) doc.text(invoice.billingAddress);
    doc.moveDown(0.5);

    if (invoice.shippingAddress) {
      doc.fontSize(12).text("Ship To:", { underline: true });
      doc.text(invoice.shippingAddress);
      doc.moveDown(0.5);
    }

    // table header
    doc.moveDown(0.5);
    doc.fontSize(11).text("Description", 50, doc.y, { continued: true });
    doc.text("Qty", 300, doc.y, { continued: true });
    doc.text("Rate", 350, doc.y, { continued: true });
    doc.text("Amount", 450, doc.y);
    doc.moveDown(0.3);
    doc.moveTo(50, doc.y).lineTo(550, doc.y).stroke();

    // items
    invoice.items.forEach((it) => {
      const amount = (it.quantity || 0) * (it.rate || 0);
      doc.moveDown(0.4);
      doc.fontSize(10).text(it.description || "-", 50, doc.y, { continued: true });
      doc.text(String(it.quantity || 0), 300, doc.y, { continued: true });
      doc.text(`${invoice.currency || ""} ${Number(it.rate || 0).toFixed(2)}`, 350, doc.y, { continued: true });
      doc.text(`${invoice.currency || ""} ${amount.toFixed(2)}`, 450, doc.y);
    });

    doc.moveDown(0.8);
    doc.moveTo(300, doc.y).lineTo(550, doc.y).stroke();

    // summary
    const yAfter = doc.y + 5;
    doc.fontSize(11).text(`Subtotal: ${invoice.currency || ""} ${Number(invoice.subtotal || 0).toFixed(2)}`, 350, yAfter);
    doc.moveDown(0.4);
    doc.text(`Tax: ${invoice.currency || ""} ${Number(invoice.tax || 0).toFixed(2)}`, { align: "right" });
    doc.moveDown(0.4);
    doc.fontSize(12).text(`Total: ${invoice.currency || ""} ${Number(invoice.total || 0).toFixed(2)}`, { align: "right" });
    doc.moveDown(0.4);
    doc.fontSize(11).text(`Amount Paid: ${invoice.currency || ""} ${Number(invoice.amountPaid || 0).toFixed(2)}`, { align: "right" });
    doc.moveDown(0.4);
    doc.fontSize(11).text(`Balance: ${invoice.currency || ""} ${Number(invoice.balance || 0).toFixed(2)}`, { align: "right" });

    doc.moveDown(1);
    if (invoice.terms) {
      doc.fontSize(10).text("Terms & Conditions:", { underline: true });
      doc.text(invoice.terms);
      doc.moveDown(0.4);
    }
    if (invoice.notes) {
      doc.fontSize(10).text("Notes:", { underline: true });
      doc.text(invoice.notes);
    }

    // finalize PDF and end stream
    doc.end();
  } catch (err) {
    console.error("🔥 Error generating PDF:", err);
    return res.status(500).json({ message: "Failed to generate PDF" });
  }
};
