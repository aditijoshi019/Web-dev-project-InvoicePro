import { useState, useEffect } from "react";
import api from "../api/api"; // ✅ use api instead of axios

export default function Clients() {
  const [clients, setClients] = useState([]);
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    address: "",
  });

  // ✅ Fetch Clients
  useEffect(() => {
    const fetchClients = async () => {
      try {
        const res = await api.get("/clients"); // ✅ no manual headers
        setClients(res.data);
      } catch (err) {
        console.error("Failed to fetch clients:", err);
      }
    };
    fetchClients();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/clients", form); // ✅ no manual headers
      setClients([...clients, res.data]);
      setForm({ name: "", company: "", email: "", phone: "", address: "" });
    } catch (err) {
      console.error("Error adding client:", err);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4 text-blue-700">Clients</h2>

      <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow mb-6">
        <div className="grid grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Client Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="border p-2 rounded w-full"
            required
          />
          <input
            type="text"
            placeholder="Company"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            className="border p-2 rounded w-full"
          />
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="border p-2 rounded w-full"
            required
          />
          <input
            type="text"
            placeholder="Phone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="border p-2 rounded w-full"
          />
          <textarea
            placeholder="Address"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            className="border p-2 rounded w-full col-span-2"
          ></textarea>
        </div>

        <button
          type="submit"
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add Client
        </button>
      </form>

      <h3 className="text-xl font-semibold mb-3">Saved Clients</h3>
      <div className="grid gap-4 md:grid-cols-2">
        {clients.map((client) => (
          <div key={client._id} className="border p-4 rounded shadow bg-white">
            <h4 className="font-bold text-blue-700">{client.name}</h4>
            <p>{client.company}</p>
            <p>{client.email}</p>
            <p>{client.phone}</p>
            <p>{client.address}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
