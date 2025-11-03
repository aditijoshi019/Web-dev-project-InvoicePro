import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import Template1 from "../components/Template1";
import Template2 from "../components/Template2";
import Template3 from "../components/Template3";
import Template4 from "../components/Template4";
import Template5 from "../components/Template5";
import html2pdf from "html2pdf.js";

export default function InvoiceDetail() {
  const { id } = useParams();
  const [invoice, setInvoice] = useState(null);

  useEffect(() => {
    const fetchInvoice = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`http://localhost:5000/api/invoices/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setInvoice(res.data);
      } catch (err) {
        console.error("Failed to fetch invoice:", err);
      }
    };
    fetchInvoice();
  }, [id]);

  if (!invoice) return <p className="p-6">Loading invoice details...</p>;

  // Select template dynamically based on stored template number or name
  const templateName =
    invoice.selectedTemplate || invoice.templateNumber || "template1";

  const templates = {
    template1: Template1,
    template2: Template2,
    template3: Template3,
    template4: Template4,
    template5: Template5,
  };

  const SelectedTemplate = templates[templateName] || Template1;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-blue-700">
          Invoice #{invoice.invoiceNumber}
        </h2>
        <button
          onClick={() => {
            const element = document.getElementById("invoice-preview");
            html2pdf().from(element).save(`invoice-${invoice.invoiceNumber}.pdf`);
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Download PDF
        </button>
      </div>

      <div id="invoice-preview" className="bg-white shadow rounded-lg p-4">
        <SelectedTemplate data={invoice} />
      </div>
    </div>
  );
}
