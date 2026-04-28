// import React from 'react';
// import { Calendar, CheckCircle, FileText, Clock, Scan, TrendingUp } from 'lucide-react';

// const EmployeeDashboard = () => {
//   const stats = [
//     { title: "Working Days", value: "22", sub: "April 2026", color: "bg-gray-500", icon: <Calendar size={18} /> },
//     { title: "Present Days", value: "17", sub: "Of 22 so far", color: "bg-orange-500", icon: <CheckCircle size={18} /> },
//     { title: "Casual Leave", value: "0.5", sub: "Available Balance", color: "bg-cyan-500", icon: <FileText size={18} /> },
//     { title: "Late Arrivals", value: "4", sub: "Penalty Applied", color: "bg-red-500", icon: <Clock size={18} /> },
//   ];

//   const recentEntries = [
//     { date: "2026-04-27", in: "17:49", out: "18:05", status: "LATE" },
//     { date: "2026-04-24", in: "09:27", out: "18:25", status: "PRESENT" },
//     { date: "2026-04-23", in: "10:27", out: "19:16", status: "LATE" },
//     { date: "2026-04-22", in: "10:30", out: "19:37", status: "LATE" },
//     { date: "2026-04-21", in: "09:21", out: "19:31", status: "PRESENT" },
//   ];

//   return (
//     <div className="min-h-screen bg-[#1A1B1F] text-[#E4E4E7] font-sans p-6 lg:p-10">
//       {/* --- TOP BAR --- */}
//       <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 pb-6 border-b border-gray-800">
//         <div>
//           <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
//           <p className="text-[10px] text-gray-500 tracking-[0.2em] font-mono mt-1 uppercase">
//             STARDATE: 2026-04-27 // STATUS: NOMINAL
//           </p>
//         </div>
//         <div className="flex items-center gap-4 mt-4 md:mt-0">
//           <div className="text-right">
//             <p className="text-[10px] text-gray-500 uppercase tracking-widest">Local Time</p>
//             <p className="text-xl font-mono font-bold text-white">11:54:36 PM</p>
//           </div>
//           <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus" alt="Profile" className="w-12 h-12 rounded-xl bg-gray-800 border border-gray-700 p-1" />
//         </div>
//       </header>

//       {/* --- STATS GRID --- */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//         {stats.map((stat, i) => (
//           <div key={i} className="bg-[#232429] rounded-2xl p-6 border border-gray-800 relative overflow-hidden group">
//             <div className="flex justify-between items-start mb-4">
//               <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{stat.title}</span>
//               <span className="text-gray-500 group-hover:text-orange-500 transition-colors">{stat.icon}</span>
//             </div>
//             <h2 className="text-4xl font-bold mb-1">{stat.value}</h2>
//             <p className="text-[10px] text-gray-500 uppercase tracking-wider">{stat.sub}</p>
//             {/* Progress Bar */}
//             <div className="absolute bottom-0 left-0 w-full h-1 bg-gray-800">
//               <div className={`h-full ${stat.color} opacity-80`} style={{ width: '65%' }}></div>
//             </div>
//           </div>
//         ))}
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//         {/* --- ACTIVITY CHART --- */}
//         <div className="lg:col-span-2 bg-[#232429] rounded-2xl p-6 border border-gray-800">
//           <div className="flex justify-between items-center mb-8">
//             <div>
//               <h3 className="text-lg font-bold">Recent Activity</h3>
//               <p className="text-[10px] text-gray-500 uppercase tracking-widest">Last 14 Entries</p>
//             </div>
//             <TrendingUp className="text-orange-500" size={20} />
//           </div>
//           <div className="flex items-end justify-between h-48 gap-1">
//             {[80, 90, 85, 70, 95, 80, 85, 90, 75, 80, 95, 70, 85, 90].map((h, i) => (
//               <div key={i} className="flex flex-col items-center w-full group">
//                 <div 
//                   style={{ height: `${h}%` }} 
//                   className={`w-full rounded-t-sm transition-all ${i > 10 ? 'bg-orange-500' : 'bg-emerald-500'} opacity-80 group-hover:opacity-100`}
//                 />
//                 <span className="text-[8px] text-gray-600 mt-2 font-mono">04-{i + 8}</span>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* --- MONTH BREAKDOWN --- */}
//         <div className="bg-[#232429] rounded-2xl p-6 border border-gray-800 flex flex-col justify-between">
//           <h3 className="text-lg font-bold">Month Breakdown</h3>
//           <div className="relative flex items-center justify-center my-4">
//             <div className="w-32 h-32 rounded-full border-[12px] border-emerald-500 border-t-orange-500 border-r-cyan-500 rotate-45"></div>
//             <div className="absolute text-center">
//               <p className="text-2xl font-bold">85%</p>
//               <p className="text-[8px] text-gray-500 uppercase">Avg</p>
//             </div>
//           </div>
//           <div className="space-y-2">
//             <div className="flex justify-between text-[10px]"><span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-emerald-500" /> Present</span> <span>13</span></div>
//             <div className="flex justify-between text-[10px]"><span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-orange-500" /> Late</span> <span>4</span></div>
//             <div className="flex justify-between text-[10px]"><span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-cyan-500" /> Leave</span> <span>2</span></div>
//           </div>
//         </div>

//         {/* --- RECENT ENTRIES TABLE --- */}
//         <div className="lg:col-span-2 bg-[#232429] rounded-2xl p-6 border border-gray-800">
//           <div className="flex justify-between items-center mb-6">
//             <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400">Recent Entries</h3>
//             <button className="text-orange-500 text-[10px] font-bold uppercase hover:underline">View all</button>
//           </div>
//           <div className="overflow-x-auto">
//             <table className="w-full text-left">
//               <thead>
//                 <tr className="text-[10px] text-gray-500 uppercase tracking-[0.2em] border-b border-gray-800">
//                   <th className="pb-4 font-medium">Date</th>
//                   <th className="pb-4 font-medium text-center">In</th>
//                   <th className="pb-4 font-medium text-center">Out</th>
//                   <th className="pb-4 font-medium text-right">Status</th>
//                 </tr>
//               </thead>
//               <tbody className="text-xs font-mono">
//                 {recentEntries.map((row, i) => (
//                   <tr key={i} className="border-b border-gray-800/50 hover:bg-white/5 transition-colors">
//                     <td className="py-4 font-bold">{row.date}</td>
//                     <td className="py-4 text-center">{row.in}</td>
//                     <td className="py-4 text-center">{row.out}</td>
//                     <td className="py-4 text-right">
//                       <span className={`px-3 py-1 rounded-full text-[9px] font-bold ${
//                         row.status === 'PRESENT' ? 'text-emerald-500 bg-emerald-500/10 border border-emerald-500/20' : 'text-orange-500 bg-orange-500/10 border border-orange-500/20'
//                       }`}>
//                         {row.status}
//                       </span>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>

//         {/* --- QUICK CHECK-IN --- */}
//         <div className="bg-[#232429] rounded-2xl p-8 border border-gray-800 flex flex-col items-center justify-center text-center">
//           <div className="w-16 h-16 bg-gray-800 rounded-2xl flex items-center justify-center mb-4 border border-gray-700">
//             <Scan className="text-orange-500" size={32} />
//           </div>
//           <h3 className="text-lg font-bold mb-2">Quick Check-in</h3>
//           <p className="text-xs text-gray-500 mb-8 max-w-[200px]">Scan your QR badge to log in or out for the day.</p>
//           <button className="w-full py-4 bg-orange-500 hover:bg-orange-400 text-black font-bold rounded-xl transition-all">
//             Open Scanner
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default EmployeeDashboard;


// import React, { useEffect, useState } from 'react';
// import { Calendar, CheckCircle, FileText, Clock, Scan, TrendingUp } from 'lucide-react';

// const EmployeeDashboard = () => {
//   const [stats, setStats] = useState([]);
//   const [recentEntries, setRecentEntries] = useState([]);
//   const [time, setTime] = useState("");

//   useEffect(() => {
//     const user = JSON.parse(localStorage.getItem("user"));
//     const attendance = JSON.parse(localStorage.getItem("attendance")) || [];

//     if (!user) return;

//     // Filter only current user data
//     const userAttendance = attendance.filter(
//       (a) => a.email === user.email
//     );

//     // 📊 Calculations
//     const workingDays = 22;

//     const presentDays = userAttendance.filter(
//       (a) => a.status === "PRESENT" || a.status === "LATE"
//     ).length;

//     const lateDays = userAttendance.filter(
//       (a) => a.status === "LATE"
//     ).length;

//     // 🎯 Casual Leave Logic
//     let casualLeave = 1;
//     if (lateDays >= 3) {
//       casualLeave -= 0.5;
//     }

//     // 📊 Stats
//     setStats([
//       {
//         title: "Working Days",
//         value: workingDays,
//         sub: "April 2026",
//         color: "bg-gray-500",
//         icon: <Calendar size={18} />,
//       },
//       {
//         title: "Present Days",
//         value: presentDays,
//         sub: `Of ${workingDays}`,
//         color: "bg-orange-500",
//         icon: <CheckCircle size={18} />,
//       },
//       {
//         title: "Casual Leave",
//         value: casualLeave,
//         sub: "Available Balance",
//         color: "bg-cyan-500",
//         icon: <FileText size={18} />,
//       },
//       {
//         title: "Late Arrivals",
//         value: lateDays,
//         sub: lateDays >= 3 ? "Penalty Applied" : "Normal",
//         color: "bg-red-500",
//         icon: <Clock size={18} />,
//       },
//     ]);

//     // 🕒 Recent Entries
//     setRecentEntries(userAttendance.slice(-5).reverse());
//   }, []);

//   // ⏰ Live Clock
//   useEffect(() => {
//     const interval = setInterval(() => {
//       const now = new Date();
//       setTime(now.toLocaleTimeString());
//     }, 1000);

//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="min-h-screen bg-[#1A1B1F] text-[#E4E4E7] p-6 lg:p-10">
      
//       {/* HEADER */}
//       <header className="flex justify-between mb-10 border-b border-gray-800 pb-6">
//         <div>
//           <h1 className="text-2xl font-bold">Dashboard</h1>
//           <p className="text-[10px] text-gray-500 uppercase">
//             Attendance System
//           </p>
//         </div>

//         <div className="text-right">
//           <p className="text-[10px] text-gray-500">Local Time</p>
//           <p className="text-xl font-mono">{time}</p>
//         </div>
//       </header>

//       {/* STATS */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//         {stats.map((stat, i) => (
//           <div key={i} className="bg-[#232429] p-6 rounded-2xl border border-gray-800">
//             <div className="flex justify-between mb-2">
//               <span className="text-xs text-gray-400">{stat.title}</span>
//               {stat.icon}
//             </div>
//             <h2 className="text-3xl font-bold">{stat.value}</h2>
//             <p className="text-xs text-gray-500">{stat.sub}</p>
//           </div>
//         ))}
//       </div>

//       {/* RECENT TABLE */}
//       <div className="bg-[#232429] p-6 rounded-2xl border border-gray-800 mb-8">
//         <h3 className="mb-4 font-bold">Recent Entries</h3>

//         <table className="w-full text-sm">
//           <thead>
//             <tr className="text-gray-400 text-xs">
//               <th>Date</th>
//               <th>In</th>
//               <th>Out</th>
//               <th>Status</th>
//             </tr>
//           </thead>

//           <tbody>
//             {recentEntries.map((row, i) => (
//               <tr key={i} className="text-center border-t border-gray-800">
//                 <td>{row.date}</td>
//                 <td>{row.inTime}</td>
//                 <td>{row.outTime}</td>
//                 <td className={row.status === "LATE" ? "text-orange-500" : "text-green-500"}>
//                   {row.status}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {/* CHECK-IN */}
//       <div className="bg-[#232429] p-6 rounded-2xl border border-gray-800 text-center">
//         <Scan className="mx-auto text-orange-500 mb-4" size={40} />
//         <h3 className="font-bold mb-2">Quick Check-in</h3>
//         <button className="bg-orange-500 px-6 py-3 rounded-xl">
//           Open Scanner
//         </button>
//       </div>

//     </div>
//   );
// };

// export default EmployeeDashboard;


// import React, { useEffect, useState } from 'react';
// import { Calendar, CheckCircle, FileText, Clock, Scan, TrendingUp, User } from 'lucide-react';

// const EmployeeDashboard = () => {
//   const [stats, setStats] = useState([]);
//   const [recentEntries, setRecentEntries] = useState([]);
//   const [time, setTime] = useState("");
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     const loggedUser = JSON.parse(localStorage.getItem("user"));
//     const attendance = JSON.parse(localStorage.getItem("attendance")) || [];

//     if (!loggedUser) return;
//     setUser(loggedUser);

//     // Filter only current user data
//     const userAttendance = attendance.filter((a) => a.email === loggedUser.email);

//     // 📊 Calculations
//     const workingDays = 22;
//     const presentDays = userAttendance.filter(a => a.status === "PRESENT" || a.status === "LATE").length;
//     const lateDays = userAttendance.filter(a => a.status === "LATE").length;

//     // 🎯 Casual Leave Logic (Example: starts at 1, drops by 0.5 every 3 late arrivals)
//     const casualLeave = Math.max(0, 1 - Math.floor(lateDays / 3) * 0.5);

//     setStats([
//       { title: "Working Days", value: workingDays, sub: "April 2026", color: "bg-blue-500", icon: <Calendar size={18} />, progress: 100 },
//       { title: "Present Days", value: presentDays, sub: `Of ${workingDays} total`, color: "bg-emerald-500", icon: <CheckCircle size={18} />, progress: (presentDays / workingDays) * 100 },
//       { title: "Casual Leave", value: casualLeave, sub: "Balance Available", color: "bg-cyan-500", icon: <FileText size={18} />, progress: casualLeave * 100 },
//       { title: "Late Arrivals", value: lateDays, sub: lateDays >= 3 ? "Penalty Active" : "Under Limit", color: "bg-orange-500", icon: <Clock size={18} />, progress: (lateDays / 5) * 100 },
//     ]);

//     setRecentEntries(userAttendance.slice(-5).reverse());
//   }, []);

//   // ⏰ Live Clock
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
//     }, 1000);
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="min-h-screen bg-[#0F1013] text-[#E4E4E7] font-sans p-6 lg:p-10">
      
//       {/* HEADER */}
//       <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 pb-6 border-b border-white/5">
//         <div>
//           <h1 className="text-3xl font-bold tracking-tight text-white">System <span className="text-orange-500">Dashboard</span></h1>
//           <p className="text-[10px] text-gray-500 font-mono tracking-[0.2em] uppercase mt-1">
//             SECURE ACCESS // ID: {user?.employee_code || "UNKNOWN"}
//           </p>
//         </div>

//         <div className="flex items-center gap-6 mt-4 md:mt-0">
//           <div className="text-right hidden sm:block">
//             <p className="text-[10px] text-gray-500 uppercase tracking-widest">Local Time</p>
//             <p className="text-xl font-mono font-bold text-orange-500">{time}</p>
//           </div>
//           <div className="h-12 w-[1px] bg-gray-800 hidden sm:block" />
//           <div className="flex items-center gap-3">
//             <div className="text-right">
//                 <p className="text-sm font-bold text-white">{user?.name || "User"}</p>
//                 <p className="text-[10px] text-gray-500 uppercase">Employee</p>
//             </div>
//             <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-700 to-gray-900 border border-white/10 flex items-center justify-center">
//                 <User className="text-gray-400" size={24} />
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* STATS GRID */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
//         {stats.map((stat, i) => (
//           <div key={i} className="bg-[#16171B] rounded-2xl p-6 border border-white/5 relative overflow-hidden group hover:border-orange-500/30 transition-all">
//             <div className="flex justify-between items-start mb-4">
//               <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{stat.title}</span>
//               <div className="text-gray-500 group-hover:text-orange-500 transition-colors">{stat.icon}</div>
//             </div>
//             <h2 className="text-4xl font-bold mb-1">{stat.value}</h2>
//             <p className="text-[10px] text-gray-500 uppercase tracking-wider">{stat.sub}</p>
            
//             {/* Minimalist Progress Bar */}
//             <div className="absolute bottom-0 left-0 w-full h-[2px] bg-white/5">
//               <div 
//                 className={`h-full ${stat.color} transition-all duration-1000`} 
//                 style={{ width: `${stat.progress}%` }} 
//               />
//             </div>
//           </div>
//         ))}
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//         {/* RECENT ENTRIES TABLE */}
//         <div className="lg:col-span-2 bg-[#16171B] rounded-3xl p-8 border border-white/5 shadow-xl">
//           <div className="flex justify-between items-center mb-8">
//             <h3 className="text-sm font-bold uppercase tracking-widest text-gray-400 flex items-center gap-2">
//                 <TrendingUp size={16} className="text-orange-500" /> Recent Activity
//             </h3>
//           </div>

//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead>
//                 <tr className="text-[10px] text-gray-500 uppercase tracking-[0.2em] text-left border-b border-white/5">
//                   <th className="pb-4 font-medium">Date</th>
//                   <th className="pb-4 font-medium">Time In</th>
//                   <th className="pb-4 font-medium">Time Out</th>
//                   <th className="pb-4 font-medium text-right">Status</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-white/5">
//                 {recentEntries.length > 0 ? recentEntries.map((row, i) => (
//                   <tr key={i} className="hover:bg-white/[0.02] transition-colors group">
//                     <td className="py-4 text-sm font-bold font-mono">{row.date}</td>
//                     <td className="py-4 text-sm text-gray-400 font-mono">{row.inTime}</td>
//                     <td className="py-4 text-sm text-gray-400 font-mono">{row.outTime}</td>
//                     <td className="py-4 text-right">
//                       <span className={`px-3 py-1 rounded-full text-[9px] font-bold border ${
//                         row.status === 'PRESENT' 
//                         ? 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20' 
//                         : 'text-orange-500 bg-orange-500/10 border-orange-500/20'
//                       }`}>
//                         {row.status}
//                       </span>
//                     </td>
//                   </tr>
//                 )) : (
//                     <tr>
//                         <td colSpan="4" className="py-10 text-center text-gray-500 text-xs italic">No attendance records found for this period.</td>
//                     </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>

//         {/* QUICK CHECK-IN ACTION */}
//         <div className="flex flex-col gap-6">
//             <div className="bg-gradient-to-br from-[#16171B] to-[#0F1013] rounded-3xl p-8 border border-white/5 flex flex-col items-center justify-center text-center shadow-xl">
//                 <div className="w-20 h-20 bg-orange-500/10 rounded-3xl flex items-center justify-center mb-6 border border-orange-500/20 group hover:bg-orange-500 transition-all duration-300">
//                     <Scan className="text-orange-500 group-hover:text-black" size={36} />
//                 </div>
//                 <h3 className="text-xl font-bold mb-2 text-white">Terminal Access</h3>
//                 <p className="text-xs text-gray-500 mb-8 leading-relaxed">
//                     Ready to start or end your shift? <br/>Open the scanner to authenticate.
//                 </p>
//                 <button 
//                     className="w-full py-4 bg-orange-500 hover:bg-orange-400 text-black font-bold rounded-2xl transition-all shadow-lg shadow-orange-500/20 active:scale-95"
//                     onClick={() => window.location.hash = '/scanner'} // Simple route trigger
//                 >
//                     Open QR Scanner
//                 </button>
//             </div>

//             {/* STATUS TIP */}
//             <div className="bg-[#16171B] rounded-2xl p-5 border-l-4 border-orange-500">
//                 <p className="text-[10px] text-gray-500 uppercase font-bold mb-1">Policy Note</p>
//                 <p className="text-xs text-gray-300">Late arrivals (after 09:30) are penalized 0.5 casual leaves for every 3 occurrences.</p>
//             </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default EmployeeDashboard;



import React, { useEffect, useState } from 'react';
import { Calendar, CheckCircle, FileText, Clock, Scan, TrendingUp, User } from 'lucide-react';
import { useNavigate } from "react-router-dom";

const PRIMARY = "#E0A23A";

const EmployeeDashboard = () => {
  const [stats, setStats] = useState([]);
  const [recentEntries, setRecentEntries] = useState([]);
  const [time, setTime] = useState("");
  const [user, setUser] = useState(null);
  const navigate = useNavigate();



  
  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("user"));
    const attendance = JSON.parse(localStorage.getItem("attendance")) || [];

    if (!loggedUser) return;
    setUser(loggedUser);

    const userAttendance = attendance.filter((a) => a.email === loggedUser.email);

   const workingDays = 22;

const presentDays = userAttendance.filter(
  a => a.status === "PRESENT" || a.status === "LATE"
).length;

const lateDays = userAttendance.filter(
  a => a.status === "LATE"
).length;

// 🎯 CL + LOP Logic
let totalDeduction = Math.floor(lateDays / 3) * 0.5;

let casualLeave = 1;
let lossOfPay = 0;

if (totalDeduction <= casualLeave) {
  casualLeave = casualLeave - totalDeduction;
} else {
  lossOfPay = totalDeduction - casualLeave;
  casualLeave = 0;
}

    setStats([
  {
    title: "Working Days",
    value: workingDays,
    sub: "April 2026",
    icon: <Calendar size={18} />,
    progress: 100
  },
  {
    title: "Present Days",
    value: presentDays,
    sub: `Of ${workingDays} total`,
    icon: <CheckCircle size={18} />,
    progress: (presentDays / workingDays) * 100
  },
  {
    title: "Casual Leave",
    value: casualLeave.toFixed(1),
    sub: "Balance Available",
    icon: <FileText size={18} />,
    progress: casualLeave * 100
  },
  {
    title: "Late Arrivals",
    value: lateDays,
    sub: lateDays >= 3 ? "Penalty Active" : "Under Limit",
    icon: <Clock size={18} />,
    progress: (lateDays / 5) * 100
  },
  {
    title: "Loss of Pay",
    value: lossOfPay.toFixed(1),
    sub: lossOfPay > 0 ? "Salary Deduction" : "No Deduction",
    icon: <FileText size={18} />,
    progress: lossOfPay * 100
  }
]);

    setRecentEntries(userAttendance.slice(-5).reverse());
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#0F1013] text-[#E4E4E7] p-6 lg:p-10">

      {/* HEADER */}
      <header className="flex flex-col md:flex-row justify-between mb-10 pb-6 border-b border-white/5">
        <div>
          <h1 className="text-3xl font-bold text-white">
            System <span style={{ color: PRIMARY }}>Dashboard</span>
          </h1>
          <p className="text-[10px] text-gray-500 font-mono uppercase mt-1">
            SECURE ACCESS // ID: {user?.employee_code || "UNKNOWN"}
          </p>
        </div>

        <div className="flex items-center gap-6 mt-4 md:mt-0">
          <div className="text-right hidden sm:block">
            <p className="text-[10px] text-gray-500 uppercase">Local Time</p>
            <p className="text-xl font-mono font-bold" style={{ color: PRIMARY }}>
              {time}
            </p>
          </div>

          <div className="h-12 w-[1px] bg-gray-800 hidden sm:block" />

          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-bold text-white">{user?.name || "User"}</p>
              <p className="text-[10px] text-gray-500 uppercase">Employee</p>
            </div>

            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-700 to-gray-900 border border-white/10 flex items-center justify-center">
              <User className="text-gray-400" size={24} />
            </div>
          </div>
        </div>
      </header>

      {/* STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-10">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="bg-[#16171B] rounded-2xl p-6 border border-white/5 relative overflow-hidden group transition-all"
            style={{ borderColor: "rgba(224,162,58,0.1)" }}
          >
            <div className="flex justify-between mb-4">
              <span className="text-[10px] text-gray-500 uppercase">{stat.title}</span>
              <div className="text-gray-500 group-hover:text-white">{stat.icon}</div>
            </div>

            <h2 className="text-4xl font-bold">{stat.value}</h2>
            <p className="text-[10px] text-gray-500">{stat.sub}</p>

            {/* Progress */}
            <div className="absolute bottom-0 left-0 w-full h-[2px] bg-white/5">
              <div
                className="h-full transition-all duration-1000"
                style={{
                  width: `${stat.progress}%`,
                  backgroundColor: PRIMARY
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* TABLE */}
      <div className="lg:col-span-2 bg-[#16171B] rounded-3xl p-8 border border-white/5 shadow-xl">
  
  {/* HEADER */}
  <div className="flex items-center justify-between mb-6">
    <h3 className="text-sm font-bold text-gray-400 flex items-center gap-2 uppercase tracking-widest">
      <TrendingUp size={16} style={{ color: PRIMARY }} />
      Recent Activity
    </h3>
    <span className="text-[10px] text-gray-600 font-mono">
      Last {recentEntries.length} logs
    </span>
  </div>

  {/* TABLE */}
  <div className="overflow-x-auto">
    <table className="w-full min-w-[500px]">
      
      <thead>
        <tr className="text-[10px] text-gray-500 uppercase tracking-widest border-b border-white/5 text-left">
          <th className="pb-4 font-medium">Date</th>
          <th className="pb-4 font-medium">In Time</th>
          <th className="pb-4 font-medium">Out Time</th>
          <th className="pb-4 font-medium text-right">Status</th>
        </tr>
      </thead>

      <tbody className="divide-y divide-white/5">
        {recentEntries.length > 0 ? (
          recentEntries.map((row, i) => (
            <tr
              key={i}
              className="hover:bg-white/[0.02] transition-all duration-200 group"
            >
              <td className="py-4 font-mono text-sm text-white">
                {row.date}
              </td>

              <td className="py-4 text-sm text-gray-400 font-mono">
                {row.inTime || "--"}
              </td>

              <td className="py-4 text-sm text-gray-400 font-mono">
                {row.outTime || "--"}
              </td>

              <td className="py-4 text-right">
                <span
                  className="px-3 py-1 rounded-full text-[10px] font-bold border transition-all"
                  style={{
                    color:
                      row.status === "PRESENT"
                        ? "#10B981"
                        : row.status === "LATE"
                        ? PRIMARY
                        : "#EF4444",

                    borderColor:
                      row.status === "PRESENT"
                        ? "#10B98133"
                        : row.status === "LATE"
                        ? "#E0A23A33"
                        : "#EF444433",

                    background:
                      row.status === "PRESENT"
                        ? "rgba(16,185,129,0.1)"
                        : row.status === "LATE"
                        ? "rgba(224,162,58,0.1)"
                        : "rgba(239,68,68,0.1)",
                  }}
                >
                  {row.status}
                </span>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td
              colSpan="4"
              className="text-center py-12 text-gray-600 text-xs italic"
            >
              No attendance records found.
            </td>
          </tr>
        )}
      </tbody>

    </table>
  </div>
</div>

        {/* QR CARD */}
        <div className="bg-[#16171B] rounded-3xl p-8 border border-white/5 text-center">
          <div
            className="w-20 h-20 rounded-3xl flex items-center justify-center mb-6 mx-auto"
            style={{
              background: "rgba(224,162,58,0.1)",
              border: "1px solid rgba(224,162,58,0.2)"
            }}
          >
            <Scan style={{ color: PRIMARY }} size={36} />
          </div>

          <h3 className="text-lg font-bold mb-2">Terminal Access</h3>
          <p className="text-xs text-gray-500 mb-6">
            Scan your QR to login/logout
          </p>

         <button
  onClick={() => navigate("/qr")}
  className="w-full py-3 rounded-xl font-bold text-black transition hover:opacity-90 active:scale-95"
  style={{ backgroundColor: PRIMARY }}
>
  Open Scanner
</button>
        </div>

      </div>
    </div>
  );
};

export default EmployeeDashboard;