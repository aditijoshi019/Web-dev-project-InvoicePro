import { useState, useEffect } from "react";
import api from "../api/api"; // ✅ custom axios with token interceptor
import { useNavigate } from "react-router-dom";
import Template1 from "../components/Template1";
import Template2 from "../components/Template2";
import Template3 from "../components/Template3";
import Template4 from "../components/Template4";
import Template5 from "../components/Template5";
import html2pdf from "html2pdf.js";

export default function CreateInvoice() {
  const [form, setForm] = useState({
    invoiceNumber: "",
    date: "",
    companyName: "",
    clientName: "",
    billingAddress: "",
    shippingAddress: "",
    currency: "INR",
    items: [{ description: "", quantity: 1, rate: 0 }],
    taxRate: 0,
    amountPaid: 0,
    terms: "",
    notes: "",
  });

  const [clients, setClients] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState("template1");
  const navigate = useNavigate();

  // ✅ Fetch clients with token
  useEffect(() => {
    const fetchClients = async () => {
      try {
        const res = await api.get("/clients");
        setClients(res.data);
      } catch (err) {
        console.error("Failed to fetch clients:", err);
      }
    };
    fetchClients();
  }, []);

  const handleItemChange = (index, field, value) => {
    const updatedItems = [...form.items];
    updatedItems[index][field] = value;
    setForm({ ...form, items: updatedItems });
  };

  const addItem = () => {
    setForm({
      ...form,
      items: [...form.items, { description: "", quantity: 1, rate: 0 }],
    });
  };

  const removeItem = (index) => {
    const updatedItems = form.items.filter((_, i) => i !== index);
    setForm({ ...form, items: updatedItems });
  };

  const subtotal = form.items.reduce(
    (acc, item) => acc + item.quantity * item.rate,
    0
  );
  const taxAmount = (subtotal * form.taxRate) / 100;
  const total = subtotal + taxAmount;
  const balance = total - form.amountPaid;

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {

      console.log("Payload:", {
        ...form,
        subtotal,
        total,
        balance,
        selectedTemplate,
      });
  
      await api.post("/invoices", {
        ...form,
        subtotal,
        total,
        balance,
        selectedTemplate,
      });

      alert("✅ Invoice created successfully!");
      navigate("/invoices");
    } catch (err) {
      console.error(err);
      alert("❌ Failed to create invoice");
    }
  };

  const renderTemplate = () => {
    const data = { ...form, subtotal, taxAmount, total, balance };
    switch (selectedTemplate) {
      case "template1":
        return <Template1 data={data} />;
      case "template2":
        return <Template2 data={data} />;
      case "template3":
        return <Template3 data={data} />;
      case "template4":
        return <Template4 data={data} />;
      case "template5":
        return <Template5 data={data} />;
      default:
        return <Template1 data={data} />;
    }
  };

  const downloadPDF = () => {
    const element = document.getElementById("invoice-preview");
    element.style.width = "800px";

    const opt = {
      margin: 0.5,
      filename: `invoice-${Date.now()}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
    };
    html2pdf().set(opt).from(element).save();
  };

  return (
    <div className="flex flex-col md:flex-row gap-6 p-6 bg-gray-50 min-h-screen">
      {/* LEFT FORM */}
      <div className="md:w-2/3 bg-white p-6 rounded-lg shadow-lg overflow-y-auto max-h-[90vh]">
        <form onSubmit={handleSubmit}>
          <h2 className="text-2xl font-bold mb-6">Create Invoice</h2>

          {/* Company Name */}
          <div className="mb-4">
            <label className="block text-gray-700 font-medium mb-1">
              Company Name
            </label>
            <input
              type="text"
              name="companyName"
              value={form.companyName}
              onChange={(e) => setForm({ ...form, companyName: e.target.value })}
              className="w-full border rounded px-3 py-2"
              placeholder="Enter your business or company name"
              required
            />
          </div>

          {/* Invoice Info */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-gray-700 mb-2">Invoice Number</label>
              <input
                type="text"
                className="border rounded p-2 w-full"
                value={form.invoiceNumber}
                onChange={(e) =>
                  setForm({ ...form, invoiceNumber: e.target.value })
                }
                required
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Date</label>
              <input
                type="date"
                className="border rounded p-2 w-full"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                required
              />
            </div>
          </div>

          {/* Client Selection */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block mb-1 font-medium text-gray-700">
                Select Existing Client
              </label>
              <select
                value={form.clientName}
                onChange={(e) =>
                  setForm({ ...form, clientName: e.target.value })
                }
                className="border p-2 rounded w-full"
              >
                <option value="">Select a client</option>
                {clients.map((client) => (
                  <option key={client._id} value={client.name}>
                    {client.name} — {client.company}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">
                Bill To (Manual)
              </label>
              <input
                type="text"
                className="border rounded p-2 w-full"
                value={form.clientName}
                onChange={(e) =>
                  setForm({ ...form, clientName: e.target.value })
                }
                placeholder="Enter client name manually if not in list"
                required
              />
            </div>
          </div>

          {/* Billing & Shipping */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-gray-700 mb-2">Billing Address</label>
              <input
                type="text"
                className="border rounded p-2 w-full"
                value={form.billingAddress}
                onChange={(e) =>
                  setForm({ ...form, billingAddress: e.target.value })
                }
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2">
                Shipping Address
              </label>
              <input
                type="text"
                className="border rounded p-2 w-full"
                value={form.shippingAddress}
                onChange={(e) =>
                  setForm({ ...form, shippingAddress: e.target.value })
                }
              />
            </div>
          </div>

          {/* Currency */}
          <div className="mb-6">
            <label className="block text-gray-700 mb-2">Currency</label>
            <select
              className="border rounded p-2 w-full"
              value={form.currency}
              onChange={(e) => setForm({ ...form, currency: e.target.value })}
            >
              <option value="INR">₹ Rupees (INR)</option>
              <option value="USD">$ Dollars (USD)</option>
              <option value="EUR">€ Euro (EUR)</option>
              <option value="GBP">£ Pound (GBP)</option>
            </select>
          </div>

          {/* Items */}
          <div className="mb-6">
            <label className="block text-gray-700 font-semibold mb-2">
              Items
            </label>
            {form.items.map((item, index) => (
              <div
                key={index}
                className="grid grid-cols-4 gap-4 mb-3 items-center"
              >
                <input
                  type="text"
                  placeholder="Item description"
                  className="border rounded p-2"
                  value={item.description}
                  onChange={(e) =>
                    handleItemChange(index, "description", e.target.value)
                  }
                />
                <input
                  type="number"
                  min="1"
                  className="border rounded p-2 w-full"
                  value={item.quantity}
                  onChange={(e) =>
                    handleItemChange(index, "quantity", e.target.value)
                  }
                />
                <input
                  type="number"
                  min="0"
                  className="border rounded p-2 w-full"
                  value={item.rate}
                  onChange={(e) =>
                    handleItemChange(index, "rate", e.target.value)
                  }
                />
                <p className="font-semibold">
                  {(item.quantity * item.rate).toFixed(2)} {form.currency}
                </p>
                <button
                  type="button"
                  onClick={() => removeItem(index)}
                  className="text-red-500 ml-2"
                >
                  ✕
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={addItem}
              className="bg-green-500 text-white px-3 py-1 rounded"
            >
              + Add Item
            </button>
          </div>

          {/* Summary */}
          <div className="bg-gray-100 p-4 rounded mb-6">
            <p>
              Subtotal:{" "}
              <strong>
                {subtotal.toFixed(2)} {form.currency}
              </strong>
            </p>
            <p>
              Tax:{" "}
              <strong>
                {taxAmount.toFixed(2)} {form.currency}
              </strong>
            </p>
            <p>
              Total:{" "}
              <strong>
                {total.toFixed(2)} {form.currency}
              </strong>
            </p>
            <p>
              Amount Paid:{" "}
              <strong>
                {form.amountPaid} {form.currency}
              </strong>
            </p>
            <p>
              Balance:{" "}
              <strong>
                {balance.toFixed(2)} {form.currency}
              </strong>
            </p>
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
          >
            Create Invoice
          </button>
        </form>
      </div>

      {/* RIGHT: Template Preview */}
      <div className="md:w-1/3 bg-white p-4 rounded-lg shadow-lg">
        <h3 className="text-lg font-semibold mb-3">Choose Template</h3>

        <div className="grid grid-cols-2 gap-2 mb-4">
          {["template1", "template2", "template3", "template4", "template5"].map(
            (tpl) => (
              <button
                key={tpl}
                onClick={() => setSelectedTemplate(tpl)}
                className={`p-2 rounded border text-sm ${
                  selectedTemplate === tpl
                    ? "border-blue-600 bg-blue-50 font-semibold"
                    : "border-gray-300 hover:bg-gray-100"
                }`}
              >
                {tpl.toUpperCase()}
              </button>
            )
          )}
        </div>

        <div
          id="invoice-preview"
          className="bg-gray-50 p-3 rounded shadow-inner overflow-auto h-[70vh]"
        >
          {renderTemplate()}
        </div>

        <div className="flex gap-3 mt-4">
          <button
            onClick={downloadPDF}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Download PDF
          </button>

          <button
            onClick={() => navigate("/dashboard")}
            className="bg-gray-500 text-white px-4 py-2 rounded"
          >
            Save & Exit
          </button>

          <button
            onClick={() => navigate("/")}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Go to Home
          </button>
        </div>
      </div>
    </div>
  );
}
