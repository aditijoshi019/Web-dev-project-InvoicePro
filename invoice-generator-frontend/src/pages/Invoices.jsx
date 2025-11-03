// src/pages/Invoices.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

export default function Invoices() {
  const [invoices, setInvoices] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchInvoices = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:5000/api/invoices", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setInvoices(res.data);
      } catch (err) {
        console.error(err);
        if (err.response?.status === 401) {
          // not authenticated
          navigate("/login");
        } else {
          alert("Failed to fetch invoices");
        }
      }
    };
    fetchInvoices();
  }, [navigate]);

  return (
    <div className="max-w-5xl mx-auto p-4 bg-white rounded shadow">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Invoices</h1>
        <Link to="/create-invoice" className="bg-blue-500 text-white px-4 py-2 rounded">
          + Create Invoice
        </Link>
      </div>

      {invoices.length === 0 ? (
        <p>No invoices yet.</p>
      ) : (
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2 text-left">Invoice #</th>
              <th className="p-2 text-left">Company</th>
              <th className="p-2 text-left">Date</th>
              <th className="p-2 text-left">Total</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((inv) => (
              <tr key={inv._id} className="border-t hover:bg-gray-50">
                <td className="p-2">
                  <Link to={`/invoices/${inv._id}`} className="text-blue-600 hover:underline">
                    {inv.invoiceNumber || inv._id.slice(-6)}
                  </Link>
                </td>
                <td className="p-2">{inv.companyName}</td>
                <td className="p-2">{inv.date ? new Date(inv.date).toLocaleDateString() : ""}</td>
                <td className="p-2">{inv.currency} {Number(inv.total || 0).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
