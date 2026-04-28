import React from "react";
import {
  Users,
  Clock,
  AlertCircle,
  ArrowUpRight,
  TrendingUp,
  FileX, // ✅ FIXED: added missing import
} from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

// ---------------- MOCK DATA ----------------
const attendanceData = [
  { name: "Marcus", present: 14, late: 3, leave: 2 },
  { name: "Elena", present: 16, late: 2, leave: 1 },
  { name: "Warren", present: 18, late: 0, leave: 0 },
  { name: "Sarah", present: 15, late: 2, leave: 2 },
];

const breakdownData = [
  { name: "Present", value: 57, color: "#f9a825" },
  { name: "Late", value: 12, color: "#f59e0b" },
  { name: "Leave", value: 5, color: "#22d3ee" },
  { name: "LOP", value: 2, color: "#ef4444" },
];

// ---------------- MAIN DASHBOARD ----------------
const AdminDashboard = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">

      {/* HEADER */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/5 pb-8">
        <div>
          <h1 className="text-4xl font-bold">
            System Overview
          </h1>
        </div>
      </header>

      {/* STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard title="Workforce" value="4" icon={<Users />} />
        <StatCard title="Present (MTD)" value="57" icon={<TrendingUp />} />
        <StatCard title="Late Arrivals" value="12" icon={<Clock />} />
        <StatCard title="Pending Leaves" value="2" icon={<AlertCircle />} isRed />
      </div>

      {/* CHARTS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* BAR CHART */}
        <div className="lg:col-span-2 bg-[#161618] p-6 rounded-2xl">
          <h2 className="text-xl mb-4">Attendance Distribution</h2>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#222" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="present" stackId="a" fill="#f9a825" />
                <Bar dataKey="late" stackId="a" fill="#f59e0b" />
                <Bar dataKey="leave" stackId="a" fill="#22d3ee" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* PIE CHART */}
        <div className="bg-[#161618] p-6 rounded-2xl">
          <h2 className="text-xl mb-4">Day Breakdown</h2>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={breakdownData}
                  dataKey="value"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                >
                  {breakdownData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* ACTIONS */}
      <div className="grid md:grid-cols-2 gap-5">
        <NavCard
          title="Pending leave requests"
          sub="2 employees awaiting approval"
          icon={<FileX />}
          count="2"
        />

        <NavCard
          title="Attendance oversight"
          sub="Manual correction tools"
          icon={<Users />}
        />
      </div>
    </div>
  );
};

// ---------------- STATS CARD ----------------
const StatCard = ({ title, value, icon, isRed }) => (
  <div className="bg-[#161618] p-5 rounded-2xl border border-white/5">
    <div className="flex justify-between mb-4">
      <span className="text-xs text-gray-400 uppercase">{title}</span>
      <div className={isRed ? "text-red-400" : "text-amber-400"}>
        {icon}
      </div>
    </div>

    <div className={`text-3xl font-bold ${isRed ? "text-red-400" : "text-amber-400"}`}>
      {value}
    </div>
  </div>
);

// ---------------- NAV CARD ----------------
const NavCard = ({ title, sub, icon, count }) => (
  <div className="bg-[#161618] p-5 rounded-2xl flex justify-between items-center border border-white/5">
    <div className="flex items-center gap-4">
      <div className="text-amber-400">{icon}</div>
      <div>
        <h3 className="font-semibold flex items-center gap-2">
          {title}
          {count && (
            <span className="text-xs bg-red-500 px-2 rounded-full">
              {count}
            </span>
          )}
        </h3>
        <p className="text-sm text-gray-400">{sub}</p>
      </div>
    </div>

    <ArrowUpRight />
  </div>
);

export default AdminDashboard;