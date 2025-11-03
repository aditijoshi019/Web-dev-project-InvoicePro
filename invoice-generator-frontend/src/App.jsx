import { Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import CreateInvoice from "./pages/CreateInvoice";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Clients from "./pages/Clients";
import Invoices from "./pages/Invoices";
import ProtectedRoute from "./components/ProtectedRoute";
import InvoiceDetail from "./pages/InvoiceDetail";
import Footer from "./components/Footer";

function App() {
  const location = useLocation();

  // pages where we want full width (dashboard, clients, invoices, create-invoice)
  const fullWidthPages = [
    "/dashboard",
    "/clients",
    "/invoices",
    "/create-invoice",
  ];
  const isFullWidth = fullWidthPages.includes(location.pathname);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      {/* ✅ Use full width for dashboard/client pages */}
      <main
        className={`flex-grow ${
          isFullWidth ? "px-6 py-4" : "max-w-6xl mx-auto px-4 py-6"
        }`}
      >
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/clients" element={<Clients />} />
            <Route path="/invoices" element={<Invoices />} />
            <Route path="/create-invoice" element={<CreateInvoice />} />
            <Route path="/invoices/:id" element={<InvoiceDetail />} />

          {/* Protected routes */}
          <Route element={<ProtectedRoute />}>
            
          </Route>
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
