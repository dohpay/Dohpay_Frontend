import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { useEffect } from "react";

function DashboardLayout() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (!token) navigate("/admin");
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin");
  };

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-amber-800 text-white flex flex-col">
        <div className="p-6 text-2xl font-bold border-b border-amber-700">
          DohPay Admin
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <NavLink
            to="quotes"
            className={({ isActive }) =>
              `block px-4 py-2 rounded hover:bg-amber-700 ${
                isActive ? "bg-amber-700" : ""
              }`
            }
          >
            Quotes
          </NavLink>
          <NavLink
            to="messages"
            className={({ isActive }) =>
              `block px-4 py-2 rounded hover:bg-amber-700 ${
                isActive ? "bg-amber-700" : ""
              }`
            }
          >
            Messages
          </NavLink>
          <NavLink
            to="applications"
            className={({ isActive }) =>
              `block px-4 py-2 rounded hover:bg-amber-700 ${
                isActive ? "bg-amber-700" : ""
              }`
            }
          >
            Applications
          </NavLink>
        </nav>
        <button
          onClick={handleLogout}
          className="m-4 bg-red-600 hover:bg-red-700 px-4 py-2 rounded font-semibold"
        >
          Logout
        </button>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
}
export default DashboardLayout