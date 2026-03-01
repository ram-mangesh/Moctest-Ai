import { useNavigate } from "react-router-dom";
import { useState } from "react";

const AdminNavbar = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  // Admin name (store during login)
  const name = localStorage.getItem("name") || "Admin";
  const firstLetter = name.charAt(0).toUpperCase();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("name");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow px-4 py-3 flex justify-between items-center">
      
      {/* ADMIN LOGO */}
      <h1
        className="font-bold text-xl text-red-600 cursor-pointer"
        onClick={() => navigate("/admin")}
      >
        ExamPrep <span className="text-sm font-medium">(Admin)</span>
      </h1>

      {/* RIGHT */}
      <div className="relative flex items-center gap-3">
        
        <span className="hidden md:block text-gray-600">
          Welcome, {name}
        </span>

        {/* AVATAR */}
        <div
          onClick={() => setOpen(!open)}
          className="w-9 h-9 rounded-full bg-red-600 text-white
                     flex items-center justify-center font-semibold
                     cursor-pointer select-none"
        >
          {firstLetter}
        </div>

        {/* DROPDOWN */}
        {open && (
          <div
            className="absolute right-0 top-12 w-40 bg-white
                       border rounded shadow-md"
          >
            <button
              onClick={() => navigate("/admin")}
              className="w-full text-left px-4 py-2
                         text-sm hover:bg-gray-100"
            >
              Dashboard
            </button>

            <button
              onClick={logout}
              className="w-full text-left px-4 py-2
                         text-sm text-red-600 hover:bg-gray-100"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default AdminNavbar;
