import React, { useState, useEffect } from "react";
import {
  LayoutDashboard,
  QrCode,
  CalendarDays,
  FileX,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import ZenskarLogo from "../../assets/logo.png";

const AdminSidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { name: "Overview", path: "/admin/dashboard", icon: <LayoutDashboard size={20} /> },
    { name: "Employees", path: "/admin/employees", icon: <QrCode size={20} /> },
    { name: "Employee Attendance", path: "/admin/empattendance", icon: <CalendarDays size={20} /> },
    { name: "Leave Approvals", path: "/admin/leavesapproval", icon: <FileX size={20} /> },
  ];

  // 🔐 AUTH CHECK
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser || storedUser.role !== "admin") {
      navigate("/admin-login", { replace: true });
      return;
    }

    setUser(storedUser);
  }, [navigate]);

  // close sidebar on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // ESC close
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  // 🔥 LOGOUT FIXED
  const handleLogout = () => {
    if (!window.confirm("Logout admin?")) return;

    localStorage.removeItem("user");
    localStorage.removeItem("token");
    sessionStorage.clear();

    navigate("/admin-login", { replace: true });
  };

  return (
    <>
      {/* MOBILE BUTTON */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setIsOpen((prev) => !prev)}
          className="p-2 rounded-lg text-black"
          style={{ backgroundColor: "#E0A23A" }}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* OVERLAY */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/70 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <div
  className={`
    fixed top-0 left-0 z-50 flex flex-col
    h-screen w-72 bg-[#050505] p-6 text-gray-400
    transition-transform duration-300
    ${isOpen ? "translate-x-0" : "-translate-x-full"}
    lg:translate-x-0
  `}
  style={{ borderRight: "1px solid rgba(224,162,58,0.2)" }}
>
       
        {/* LOGO */}
        <div className="mb-8">
          <img src={ZenskarLogo} alt="logo" className="h-10" />
        </div>

        {/* MENU */}
        <div className="flex-1">
          <p className="text-[10px] uppercase mb-4 text-gray-500">
            Admin Panel
          </p>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path;

              return (
                <button
                  key={item.name}
                  onClick={() => navigate(item.path)}
                  className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition ${
                    isActive ? "text-[#E0A23A]" : "hover:text-white hover:bg-white/5"
                  }`}
                >
                  {item.icon}
                  {item.name}
                </button>
              );
            })}
          </nav>
        </div>

        {/* FOOTER */}
        <div className="flex items-center justify-between mt-6 p-3 bg-[#0A0A0A] rounded-xl">
          <div>
            <p className="text-white text-sm">{user?.name || "Admin"}</p>
            <p className="text-[10px] text-[#E0A23A]">
              {user?.employee_code || "ADMIN"}
            </p>
          </div>

          <button onClick={handleLogout}>
            <LogOut size={18} className="text-red-400" />
          </button>
        </div>
      </div>
    </>
  );
};

export default AdminSidebar;