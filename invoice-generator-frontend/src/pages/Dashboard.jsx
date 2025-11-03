import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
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
      }
    };
    fetchInvoices();
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:5000/api/invoices/${id}`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setInvoices((prev) =>
        prev.map((inv) =>
          inv._id === id ? { ...inv, status: newStatus } : inv
        )
      );
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4 text-blue-700">Invoice Overview</h2>
      {invoices.length === 0 ? (
        <p className="text-gray-500">No invoices created yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-md">
            <thead className="bg-blue-50">
              <tr>
                <th className="p-3 text-left">Invoice #</th>
                <th className="p-3 text-left">Client</th>
                <th className="p-3 text-left">Date</th>
                <th className="p-3 text-left">Total</th>
                <th className="p-3 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv) => (
                <tr
                  key={inv._id}
                  className="border-t hover:bg-blue-50 cursor-pointer"
                  onClick={() => navigate(`/invoice/${inv._id}`)} // ✅ opens detail page
                >
                  <td className="p-3">{inv.invoiceNumber}</td>
                  <td className="p-3">{inv.clientName}</td>
                  <td className="p-3">{new Date(inv.date).toLocaleDateString()}</td>
                  <td className="p-3">₹{inv.total}</td>
                  <td className="p-3">
                    <select
                      value={inv.status}
                      onClick={(e) => e.stopPropagation()} // ✅ prevent triggering row click
                      onChange={(e) => handleStatusChange(inv._id, e.target.value)}
                      className={`border rounded px-2 py-1 ${
                        inv.status === "Paid"
                          ? "bg-green-100 text-green-700"
                          : inv.status === "Overdue"
                          ? "bg-red-100 text-red-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Paid">Paid</option>
                      <option value="Overdue">Overdue</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
