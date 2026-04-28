import React from "react";
import AdminSidebar from "./AdminSidebar";

const AdminLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#0A0A0A] flex">

      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content (FIXED SHIFT) */}
      <div className="flex-1 text-white min-h-screen lg:ml-72">
        <main className="p-6 lg:p-10 w-full max-w-[1600px] mx-auto">
          {children}
        </main>
      </div>

    </div>
  );
};

export default AdminLayout;