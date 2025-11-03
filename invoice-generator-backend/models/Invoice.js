import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
  description: String,
  quantity: Number,
  rate: Number,
});

const invoiceSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    invoiceNumber: String,
    date: String,
    companyName: {
      type: String,
      required: true,
    },
    clientName: String,
    billingAddress: String,
    shippingAddress: String,
    currency: String,
    items: [itemSchema],
    taxRate: Number,
    subtotal: Number,
    total: Number,
    amountPaid: Number,
    balance: Number,
    terms: String,
    notes: String,
  },
  { timestamps: true }
);

const Invoice = mongoose.model("Invoice", invoiceSchema);
export default Invoice;
