import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/invoicepro-logo.png";

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    console.log("Stored user:", storedUser);
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setDropdownOpen(false);
    navigate("/login");
  };

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="flex justify-between items-center p-4 bg-white shadow-md sticky top-0 z-50">
      {/* Logo + Home link */}
      <Link to="/" className="flex items-center space-x-2">
        <img src={logo} alt="InvoicePro" className="w-10 h-10" />
        <h1 className="text-2xl font-bold text-blue-600">InvoicePro</h1>
      </Link>

      {/* Main Nav Links — always visible for testing */}
      <nav className="flex items-center space-x-6">
        <Link to="/" className="text-gray-700 font-medium hover:text-blue-600 transition">
          Home
        </Link>
        <Link to="/dashboard" className="text-gray-700 font-medium hover:text-blue-600 transition">
          Dashboard
        </Link>
        <Link to="/clients" className="text-gray-700 font-medium hover:text-blue-600 transition">
          Clients
        </Link>
        <Link to="/create-invoice" className="text-gray-700 font-medium hover:text-blue-600 transition">
          Create Invoice
        </Link>
      </nav>

      {/* Right side: Login/Register or Profile */}
      <div className="relative" ref={dropdownRef}>
        {!user ? (
          <Link to="/login" className="text-blue-600 font-semibold hover:underline">
            Login / Register
          </Link>
        ) : (
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 p-2 rounded-full"
            >
              <img
                src={
                  user.logo
                    ? `${import.meta.env.VITE_API_URL}${user.logo}`
                    : "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                }
                alt="User Avatar"
                className="w-8 h-8 rounded-full object-cover"
              />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-52 bg-white border rounded-lg shadow-lg p-4 animate-fade-in">
                <p className="text-sm font-semibold text-gray-800">{user.name || "User"}</p>
                <p className="text-xs text-gray-500 mb-3">{user.email}</p>
                <button
                  onClick={handleLogout}
                  className="w-full bg-red-500 text-white py-1.5 rounded-md hover:bg-red-600 transition text-sm"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
