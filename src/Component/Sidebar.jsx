import React, { useState, useEffect } from "react";
import {
  LayoutDashboard,
  QrCode,
  CalendarDays,
  FileX,
  UserCircle,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import ZenskarLogo from "../assets/logo.png";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard", path: "/empdashboard", icon: <LayoutDashboard size={20} /> },
    { name: "QR Scanner", path: "/qr", icon: <QrCode size={20} /> },
    { name: "Attendance", path: "/attendance", icon: <CalendarDays size={20} /> },
    { name: "Leaves", path: "/leaves", icon: <FileX size={20} /> },
    { name: "Profile", path: "/profile", icon: <UserCircle size={20} /> },
  ];

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) setUser(storedUser);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

 const handleLogout = () => {
  const confirmLogout = window.confirm("Are you sure you want to logout?");
  
  if (confirmLogout) {
    localStorage.clear();
    navigate("/");
  }
};

  return (
    <>
      {/* MOBILE BUTTON */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 rounded-lg text-black shadow-lg"
          style={{ backgroundColor: "#E0A23A" }}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* OVERLAY */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <div
        className={`
        fixed top-0 left-0 z-50 flex flex-col
        h-screen w-72 bg-[#050505] 
        p-6 text-gray-400
        transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full"} 
        lg:translate-x-0
      `}
        style={{ borderRight: "1px solid rgba(224,162,58,0.2)" }}
      >
        {/* HEADER */}
        <div className="flex items-center gap-4 mb-10">
          <div className="h-10 flex items-center">
            <img
              src={ZenskarLogo}
              alt="Zenskar Text Logo"
              className="h-full object-contain"
            />
          </div>
        </div>

        <div
          className="mb-6"
          style={{ borderTop: "1px solid rgba(224,162,58,0.2)" }}
        ></div>

        {/* MENU */}
        <div className="flex-1 overflow-y-auto pr-2">
          <p className="text-[10px] text-gray-600 uppercase mb-6 px-4 font-bold">
            Core Systems
          </p>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path;

              return (
                <button
                  key={item.name}
                  onClick={() => navigate(item.path)}
                  className={`
                  relative w-full flex items-center gap-4 px-4 py-3 rounded-2xl transition-all group
                  ${
                    isActive
                      ? "text-[#E0A23A]"
                      : "hover:bg-white/5 hover:text-white"
                  }
                `}
                  style={
                    isActive
                      ? {
                          background:
                            "linear-gradient(to right, rgba(224,162,58,0.1), transparent)",
                          boxShadow:
                            "inset 0 0 10px rgba(224,162,58,0.15)",
                        }
                      : {}
                  }
                >
                  {/* Active indicator */}
                  {isActive && (
                    <div
                      className="absolute left-0 top-0 h-full w-1 rounded-r"
                      style={{
                        backgroundColor: "#E0A23A",
                        boxShadow: "0 0 10px #E0A23A",
                      }}
                    />
                  )}

                  <span className="ml-2 group-hover:scale-110 transition">
                    {item.icon}
                  </span>

                  <span className="text-sm font-medium">{item.name}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* FOOTER */}
        <div
          className="mt-6 rounded-[2rem] p-4 bg-[#0A0A0A] flex items-center justify-between"
          style={{ border: "1px solid rgba(224,162,58,0.3)" }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl overflow-hidden bg-gray-800">
              <img
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name || "User"}`}
                alt="Avatar"
              />
            </div>

            <div>
              <h4 className="text-white text-sm font-bold">
                {user?.name || "Employee"}
              </h4>
              <p
                className="text-[10px] uppercase"
                style={{ color: "#E0A23A" }}
              >
                {user?.employee_code || "EMP-0000"}
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="text-gray-500 hover:text-red-500 transition"
          >
            <LogOut size={20} />
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;