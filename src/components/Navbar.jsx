import { useState } from 'react'
import { Link } from 'react-router-dom'
import { GraduationCap, Menu, X } from 'lucide-react'

import { useAuth } from "../context/AuthContext";
import { apiRequest } from "../services/api";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const { user, setUser } = useAuth();
const navigate = useNavigate();

const handleLogout = async () => {
  try {
    await apiRequest("/auth/logout", { method: "POST" });
  } catch (error) {
    console.error("Logout request failed:", error.message);
  } finally {
    // Clear stale UI authentication even if the token has expired.
    setUser(null);
    setIsOpen(false);
    navigate("/login", { replace: true });
  }
};

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Learning', path: '/learning' },
  { name: 'Books', path: '/books' },
  { name: 'About Us', path: '/about' },
  ...(!user ? [{ name: 'Sign In', path: '/login' }] : []),
]

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-6 py-4">

        <div className="flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <GraduationCap size={36} className="text-blue-600" />

            <span className="text-2xl font-bold text-blue-600">
              Gleaming<span className="text-amber-500">Kids</span>
            </span>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-slate-700 font-medium hover:text-blue-600 transition"
              >
                {link.name}
              </Link>
            ))}

            {user ? (
  <button
    type="button"
    onClick={handleLogout}
    className="bg-red-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-red-700 transition"
  >
    Logout
  </button>
) : (
  <Link
    to="/register"
    className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
  >
    Get Started
  </Link>
)}
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden text-slate-700"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>

        </div>

        {/* Mobile navigation */}
        {isOpen && (
          <div className="lg:hidden flex flex-col gap-4 pt-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="text-slate-700 font-medium hover:text-blue-600"
              >
                {link.name}
              </Link>
            ))}

           {user ? (
  <button
    type="button"
    onClick={handleLogout}
    className="bg-red-600 text-white px-6 py-3 rounded-xl text-center font-semibold"
  >
    Logout
  </button>
) : (
  <Link
    to="/register"
    onClick={() => setIsOpen(false)}
    className="bg-blue-600 text-white px-6 py-3 rounded-xl text-center font-semibold"
  >
    Get Started
  </Link>
)}
          </div>
        )}

      </nav>
    </header>
  )
}

export default Navbar