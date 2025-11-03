import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="text-center">
      {/* Hero Section */}
      <section className="py-16 bg-blue-50">
        <h1 className="text-5xl font-bold text-blue-700 mb-4">
          Simplify Your Invoicing
        </h1>
        <p className="text-gray-600 text-lg mb-6">
          Create, manage, and send invoices effortlessly with InvoicePro.
        </p>
        <div className="flex justify-center space-x-4">
          <Link
            to="/create-invoice"
            className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700"
          >
            Generate Invoice
          </Link>
          <a
            href="#workflow"
            className="border border-blue-600 text-blue-600 px-6 py-3 rounded-md hover:bg-blue-50"
          >
            Learn More
          </a>
        </div>
      </section>

      {/* Workflow Section */}
      <section id="workflow" className="py-16 px-6">
        <h2 className="text-3xl font-bold mb-8 text-blue-700">
          How It Works
        </h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div className="p-6 bg-white shadow rounded-lg">
            <h3 className="font-bold text-lg mb-2">1️⃣ Add Client Details</h3>
            <p>Save your client info once and reuse it easily for future invoices.</p>
          </div>
          <div className="p-6 bg-white shadow rounded-lg">
            <h3 className="font-bold text-lg mb-2">2️⃣ Create an Invoice</h3>
            <p>Fill in the form, select a template, and customize your invoice instantly.</p>
          </div>
          <div className="p-6 bg-white shadow rounded-lg">
            <h3 className="font-bold text-lg mb-2">3️⃣ Download or Share</h3>
            <p>Export to PDF or send invoices directly to your clients.</p>
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="py-16 bg-blue-100">
        <h2 className="text-3xl font-bold mb-8 text-blue-700">Why InvoicePro?</h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div className="p-6 bg-white shadow rounded-lg">
            <h3 className="font-semibold text-lg mb-2">💼 Professional Templates</h3>
            <p>5 ready-to-use designs to make your invoices stand out.</p>
          </div>
          <div className="p-6 bg-white shadow rounded-lg">
            <h3 className="font-semibold text-lg mb-2">⚡ Fast & Simple</h3>
            <p>Generate invoices in under a minute — no learning curve.</p>
          </div>
          <div className="p-6 bg-white shadow rounded-lg">
            <h3 className="font-semibold text-lg mb-2">🔒 Secure Data</h3>
            <p>Your client and payment data stay safe with encrypted storage.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      {/* <footer className="py-6 bg-white border-t mt-10 text-gray-600">
        <p>© {new Date().getFullYear()} InvoicePro. All rights reserved.</p>
      </footer> */}
    </div>
  );
}
