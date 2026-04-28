import React from "react";
import Sidebar from "./Sidebar";

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="lg:ml-72 text-white">
        <main className="p-6 lg:p-10 pt-20 lg:pt-10 max-w-[1600px] mx-auto">
          {children}
        </main>
      </div>

    </div>
  );
};

export default Layout;