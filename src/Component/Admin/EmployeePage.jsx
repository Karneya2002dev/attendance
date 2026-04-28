import React, { useState } from "react";
import { Search, UserPlus, Trash2, X, Calendar } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

const EmployeesPage = () => {
  const [selectedEmp, setSelectedEmp] = useState(employees[0]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">

      {/* HEADER */}
      <header className="flex justify-between items-center border-b border-white/5 pb-6">
        <div>
          <h1 className="text-2xl font-bold">Employees</h1>
          <p className="text-[10px] text-gray-500 font-mono tracking-widest uppercase mt-1">
            HR ADMIN PANEL
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-[#E0A23A] text-black px-4 py-2 rounded-xl font-bold text-sm"
        >
          <UserPlus size={18} />
          Add Employee
        </button>
      </header>

      {/* TABLE + DETAILS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* TABLE */}
        <div className="lg:col-span-2 bg-[#161618] rounded-2xl overflow-hidden border border-white/5">

          <div className="p-4 border-b border-white/5 flex items-center gap-3">
            <Search size={18} className="text-gray-500" />
            <input
              placeholder="Search employee..."
              className="bg-transparent w-full outline-none text-sm"
            />
          </div>

          <table className="w-full">
            <thead className="text-[10px] uppercase text-gray-500 bg-[#1c1c1e]">
              <tr>
                <th className="px-6 py-4">Employee</th>
                <th>ID</th>
                <th>Dept</th>
                <th>Role</th>
                <th></th>
              </tr>
            </thead>

            <tbody className="divide-y divide-white/5">
              {employees.map((emp) => (
                <tr
                  key={emp.id}
                  onClick={() => setSelectedEmp(emp)}
                  className="hover:bg-white/5 cursor-pointer"
                >
                  <td className="px-6 py-4 flex items-center gap-3">
                    <img
                      src={emp.avatar}
                      className="w-10 h-10 rounded-lg"
                    />
                    <div>
                      <p className="text-sm font-bold">{emp.name}</p>
                      <p className="text-[10px] text-gray-500">{emp.email}</p>
                    </div>
                  </td>
                  <td className="text-amber-500 text-xs">{emp.id}</td>
                  <td className="text-xs">{emp.dept}</td>
                  <td className="text-xs">{emp.role}</td>
                  <td className="text-right px-4">
                    <Trash2 size={16} className="text-red-500" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* DETAILS */}
        <div className="space-y-6">

          <div className="bg-[#161618] p-6 rounded-2xl border border-white/5">
            <img
              src={selectedEmp.avatar}
              className="w-16 h-16 rounded-xl mb-4"
            />

            <h2 className="text-xl font-bold">{selectedEmp.name}</h2>
            <p className="text-amber-500 text-xs">{selectedEmp.id}</p>

            <div className="mt-4 space-y-2 text-sm">
              <p>Dept: {selectedEmp.dept}</p>
              <p>Role: {selectedEmp.role}</p>
              <p>Joined: {selectedEmp.joined}</p>
            </div>
          </div>

          <div className="bg-[#161618] p-6 rounded-2xl flex flex-col items-center">
            <p className="text-xs text-gray-500 mb-4">Employee QR</p>
            <QRCodeSVG value={selectedEmp.id} size={160} />
          </div>

        </div>
      </div>

      {/* MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          <div className="bg-[#161618] p-6 rounded-2xl w-[400px]">

            <div className="flex justify-between mb-4">
              <h2 className="font-bold">Add Employee</h2>
              <X onClick={() => setIsModalOpen(false)} />
            </div>

            <input className="w-full mb-3 p-2 bg-black rounded" placeholder="Name" />
            <input className="w-full mb-3 p-2 bg-black rounded" placeholder="Email" />
            <input className="w-full mb-3 p-2 bg-black rounded" placeholder="Role" />

            <button className="w-full bg-[#E0A23A] text-black py-2 rounded">
              Create
            </button>

          </div>
        </div>
      )}

    </div>
  );
};

const employees = [
  {
    name: "Marcus",
    id: "EMP-7729",
    email: "marcus@zenskar.io",
    dept: "Engineering",
    role: "Senior Dev",
    joined: "2023-01-10",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus",
  },
  {
    name: "Elena",
    id: "EMP-9012",
    email: "elena@zenskar.io",
    dept: "Design",
    role: "UI Designer",
    joined: "2022-06-15",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elena",
  },
];

export default EmployeesPage;