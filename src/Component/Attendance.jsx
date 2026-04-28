// import React, { useState } from 'react';
// import { Download } from 'lucide-react';

// const Attendance = () => {
//   const [filter, setFilter] = useState('All');

//   const attendanceData = [
//     { date: "2026-04-27", day: "Mon", login: "17:49", logout: "18:05", hours: "0h 16m", status: "LATE" },
//     { date: "2026-04-24", day: "Fri", login: "09:27", logout: "18:25", hours: "8h 58m", status: "PRESENT" },
//     { date: "2026-04-23", day: "Thu", login: "10:27", logout: "19:16", hours: "8h 49m", status: "LATE" },
//     { date: "2026-04-22", day: "Wed", login: "10:30", logout: "19:37", hours: "9h 07m", status: "LATE" },
//     { date: "2026-04-21", day: "Tue", login: "09:21", logout: "19:31", hours: "10h 10m", status: "PRESENT" },
//     { date: "2026-04-20", day: "Mon", login: "09:34", logout: "19:30", hours: "9h 56m", status: "PRESENT" },
//     { date: "2026-04-17", day: "Fri", login: "09:20", logout: "19:06", hours: "9h 46m", status: "PRESENT" },
//     { date: "2026-04-16", day: "Thu", login: "09:28", logout: "18:22", hours: "8h 54m", status: "PRESENT" },
//     { date: "2026-04-15", day: "Wed", login: "09:37", logout: "19:30", hours: "9h 53m", status: "PRESENT" },
//     { date: "2026-04-14", day: "Tue", login: "09:31", logout: "18:49", hours: "9h 18m", status: "PRESENT" },
//   ];

//   const filters = ['All', 'Present', 'Late', 'Leave'];

//   return (
//     <div className="min-h-screen bg-[#1A1B1F] text-[#E4E4E7] font-sans p-6 lg:p-10">
      
//       {/* --- HEADER --- */}
//       <header className="flex justify-between items-center mb-10 pb-6 border-b border-gray-800">
//         <div>
//           <h1 className="text-2xl font-bold tracking-tight text-white">Attendance</h1>
//           <p className="text-[10px] text-gray-500 tracking-[0.2em] font-mono mt-1 uppercase">
//             STARDATE: 2026-04-27 // STATUS: NOMINAL
//           </p>
//         </div>
//         <div className="flex items-center gap-4">
//           <div className="text-right">
//             <p className="text-[10px] text-gray-500 uppercase tracking-widest">Local Time</p>
//             <p className="text-xl font-mono font-bold text-white uppercase">12:18:40 AM</p>
//           </div>
//           <img 
//             src="https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus" 
//             alt="Profile" 
//             className="w-10 h-10 rounded-lg bg-gray-800 border border-gray-700 grayscale" 
//           />
//         </div>
//       </header>

//       {/* --- ACTIONS BAR --- */}
//       <div className="flex justify-between items-center mb-8">
//         <div className="flex gap-2">
//           {filters.map((f) => (
//             <button
//               key={f}
//               onClick={() => setFilter(f)}
//               className={`px-5 py-1.5 rounded-full text-xs font-medium transition-all ${
//                 filter === f 
//                   ? 'bg-[#F4A623] text-black' 
//                   : 'bg-[#2D2E34] text-gray-400 hover:bg-gray-700'
//               }`}
//             >
//               {f}
//             </button>
//           ))}
//         </div>
//         <button className="flex items-center gap-2 bg-[#2D2E34] border border-gray-700 text-gray-300 px-4 py-2 rounded-xl text-xs font-bold hover:bg-gray-700 transition-all">
//           <Download size={16} />
//           Export CSV
//         </button>
//       </div>

//       {/* --- TABLE CONTAINER --- */}
//       <div className="bg-[#232429]/40 rounded-[2rem] border border-gray-800/50 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse">
//             <thead>
//               <tr className="text-[10px] text-gray-500 uppercase tracking-[0.2em] border-b border-gray-800/50">
//                 <th className="px-8 py-6 font-medium">Date</th>
//                 <th className="px-8 py-6 font-medium">Day</th>
//                 <th className="px-8 py-6 font-medium">Login</th>
//                 <th className="px-8 py-6 font-medium">Logout</th>
//                 <th className="px-8 py-6 font-medium">Hours</th>
//                 <th className="px-8 py-6 font-medium text-right">Status</th>
//               </tr>
//             </thead>
//             <tbody className="text-xs font-mono">
//               {attendanceData.map((row, i) => (
//                 <tr 
//                   key={i} 
//                   className="border-b border-gray-800/30 hover:bg-white/[0.02] transition-colors group"
//                 >
//                   <td className="px-8 py-5 font-bold text-gray-300">{row.date}</td>
//                   <td className="px-8 py-5 text-gray-500">{row.day}</td>
//                   <td className="px-8 py-5 text-gray-300">{row.login}</td>
//                   <td className="px-8 py-5 text-gray-300">{row.logout}</td>
//                   <td className="px-8 py-5 text-gray-300">{row.hours}</td>
//                   <td className="px-8 py-5 text-right">
//                     <span className={`px-4 py-1.5 rounded-full text-[9px] font-bold tracking-wider ${
//                       row.status === 'PRESENT' 
//                         ? 'text-[#F4A623] bg-[#F4A623]/10 border border-[#F4A623]/20' 
//                         : 'text-[#F4A623] bg-[#F4A623]/10 border border-[#F4A623]/20 opacity-60'
//                     }`}>
//                       {row.status}
//                     </span>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Attendance;

// import React, { useState, useEffect } from 'react';
// import { Download } from 'lucide-react';

// const Attendance = () => {
//   const [filter, setFilter] = useState('All');
//   const [attendanceData, setAttendanceData] = useState([]);

//   const filters = ['All', 'Present', 'Late', 'Leave'];

//   useEffect(() => {
//     const user = JSON.parse(localStorage.getItem("user"));
//     const attendance = JSON.parse(localStorage.getItem("attendance")) || [];

//     if (!user) return;

//     // Filter user data
//     const userData = attendance.filter(a => a.email === user.email);

//     // Format data (same structure as your UI expects)
//     const formatted = userData.map(item => {
//       const login = item.inTime || "-";
//       const logout = item.outTime || "-";

//       // Calculate hours
//       let hours = "-";
//       if (login !== "-" && logout !== "-") {
//         const [h1, m1] = login.split(":").map(Number);
//         const [h2, m2] = logout.split(":").map(Number);

//         const start = h1 * 60 + m1;
//         const end = h2 * 60 + m2;
//         const diff = end - start;

//         const h = Math.floor(diff / 60);
//         const m = diff % 60;

//         hours = `${h}h ${m}m`;
//       }

//       const dateObj = new Date(item.date);
//       const day = dateObj.toLocaleDateString('en-US', { weekday: 'short' });

//       return {
//         date: item.date,
//         day,
//         login,
//         logout,
//         hours,
//         status: item.status
//       };
//     });

//     setAttendanceData(formatted.reverse());
//   }, []);

//   // 🔍 Filter logic (UI unchanged)
//   const filteredData = filter === 'All'
//     ? attendanceData
//     : attendanceData.filter(row => row.status === filter.toUpperCase());

//   // 📤 Export CSV
//   const exportCSV = () => {
//     const csv = [
//       ["Date", "Day", "Login", "Logout", "Hours", "Status"],
//       ...filteredData.map(row => [
//         row.date,
//         row.day,
//         row.login,
//         row.logout,
//         row.hours,
//         row.status
//       ])
//     ]
//       .map(e => e.join(","))
//       .join("\n");

//     const blob = new Blob([csv], { type: "text/csv" });
//     const url = URL.createObjectURL(blob);

//     const a = document.createElement("a");
//     a.href = url;
//     a.download = "attendance.csv";
//     a.click();
//   };

//   return (
//     <div className="min-h-screen bg-[#1A1B1F] text-[#E4E4E7] font-sans p-6 lg:p-10">
      
//       {/* --- HEADER --- */}
//       <header className="flex justify-between items-center mb-10 pb-6 border-b border-gray-800">
//         <div>
//           <h1 className="text-2xl font-bold tracking-tight text-white">Attendance</h1>
//           <p className="text-[10px] text-gray-500 tracking-[0.2em] font-mono mt-1 uppercase">
//             STARDATE: 2026-04-27 // STATUS: NOMINAL
//           </p>
//         </div>
//         <div className="flex items-center gap-4">
//           <div className="text-right">
//             <p className="text-[10px] text-gray-500 uppercase tracking-widest">Local Time</p>
//             <p className="text-xl font-mono font-bold text-white uppercase">
//               {new Date().toLocaleTimeString()}
//             </p>
//           </div>
//           <img 
//             src="https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus" 
//             alt="Profile" 
//             className="w-10 h-10 rounded-lg bg-gray-800 border border-gray-700 grayscale" 
//           />
//         </div>
//       </header>

//       {/* --- ACTIONS BAR --- */}
//       <div className="flex justify-between items-center mb-8">
//         <div className="flex gap-2">
//           {filters.map((f) => (
//             <button
//               key={f}
//               onClick={() => setFilter(f)}
//               className={`px-5 py-1.5 rounded-full text-xs font-medium transition-all ${
//                 filter === f 
//                   ? 'bg-[#F4A623] text-black' 
//                   : 'bg-[#2D2E34] text-gray-400 hover:bg-gray-700'
//               }`}
//             >
//               {f}
//             </button>
//           ))}
//         </div>
//         <button
//           onClick={exportCSV}
//           className="flex items-center gap-2 bg-[#2D2E34] border border-gray-700 text-gray-300 px-4 py-2 rounded-xl text-xs font-bold hover:bg-gray-700 transition-all"
//         >
//           <Download size={16} />
//           Export CSV
//         </button>
//       </div>

//       {/* --- TABLE CONTAINER --- */}
//       <div className="bg-[#232429]/40 rounded-[2rem] border border-gray-800/50 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse">
//             <thead>
//               <tr className="text-[10px] text-gray-500 uppercase tracking-[0.2em] border-b border-gray-800/50">
//                 <th className="px-8 py-6 font-medium">Date</th>
//                 <th className="px-8 py-6 font-medium">Day</th>
//                 <th className="px-8 py-6 font-medium">Login</th>
//                 <th className="px-8 py-6 font-medium">Logout</th>
//                 <th className="px-8 py-6 font-medium">Hours</th>
//                 <th className="px-8 py-6 font-medium text-right">Status</th>
//               </tr>
//             </thead>
//             <tbody className="text-xs font-mono">
//               {filteredData.map((row, i) => (
//                 <tr 
//                   key={i} 
//                   className="border-b border-gray-800/30 hover:bg-white/[0.02] transition-colors group"
//                 >
//                   <td className="px-8 py-5 font-bold text-gray-300">{row.date}</td>
//                   <td className="px-8 py-5 text-gray-500">{row.day}</td>
//                   <td className="px-8 py-5 text-gray-300">{row.login}</td>
//                   <td className="px-8 py-5 text-gray-300">{row.logout}</td>
//                   <td className="px-8 py-5 text-gray-300">{row.hours}</td>
//                   <td className="px-8 py-5 text-right">
//                     <span className={`px-4 py-1.5 rounded-full text-[9px] font-bold tracking-wider ${
//                       row.status === 'PRESENT' 
//                         ? 'text-[#F4A623] bg-[#F4A623]/10 border border-[#F4A623]/20' 
//                         : 'text-[#F4A623] bg-[#F4A623]/10 border border-[#F4A623]/20 opacity-60'
//                     }`}>
//                       {row.status}
//                     </span>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Attendance;

// import React, { useState, useEffect } from 'react';
// import { Download, Calendar, Clock, Filter, User } from 'lucide-react';

// const Attendance = () => {
//   const [filter, setFilter] = useState('All');
//   const [attendanceData, setAttendanceData] = useState([]);
//   const [currentTime, setCurrentTime] = useState(new Date());

//   const filters = ['All', 'Present', 'Late', 'Leave'];

//   // Update clock every second
//   useEffect(() => {
//     const timer = setInterval(() => setCurrentTime(new Date()), 1000);
//     return () => clearInterval(timer);
//   }, []);

//   useEffect(() => {
//     const user = JSON.parse(localStorage.getItem("user"));
//     const attendance = JSON.parse(localStorage.getItem("attendance")) || [];

//     if (!user) return;

//     const userData = attendance.filter(a => a.email === user.email);

//     const formatted = userData.map(item => {
//       const login = item.inTime || "-";
//       const logout = item.outTime || "-";

//       let hours = "In Progress";
//       if (login !== "-" && logout !== "-") {
//         // Simple helper to parse "HH:MM AM/PM" or "HH:MM"
//         const parseTime = (t) => {
//           const [time, modifier] = t.split(' ');
//           let [hours, minutes] = time.split(':').map(Number);
//           if (modifier === 'PM' && hours < 12) hours += 12;
//           if (modifier === 'AM' && hours === 12) hours = 0;
//           return hours * 60 + minutes;
//         };

//         try {
//           const start = parseTime(login);
//           const end = parseTime(logout);
//           const diff = end - start;
          
//           if (diff > 0) {
//             const h = Math.floor(diff / 60);
//             const m = diff % 60;
//             hours = `${h}h ${m}m`;
//           }
//         } catch (e) {
//           hours = "-";
//         }
//       }

//       const dateObj = new Date(item.date);
//       const day = dateObj.toLocaleDateString('en-US', { weekday: 'short' });

//       return {
//         date: item.date,
//         day,
//         login,
//         logout,
//         hours,
//         status: item.status
//       };
//     });

//     setAttendanceData(formatted.reverse());
//   }, []);

//   const filteredData = filter === 'All'
//     ? attendanceData
//     : attendanceData.filter(row => row.status === filter.toUpperCase());

//   const exportCSV = () => {
//     const headers = ["Date", "Day", "Login", "Logout", "Hours", "Status"];
//     const rows = filteredData.map(r => [r.date, r.day, r.login, r.logout, r.hours, r.status]);
//     const content = [headers, ...rows].map(e => e.join(",")).join("\n");

//     const blob = new Blob([content], { type: "text/csv" });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement("a");
//     a.href = url;
//     a.download = `Attendance_${new Date().toISOString().split('T')[0]}.csv`;
//     a.click();
//   };

//   return (
//     <div className="min-h-screen bg-[#0F1013] text-[#E4E4E7] font-sans p-6 lg:p-10">
      
//       {/* HEADER */}
//       <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 pb-6 border-b border-white/5 gap-4">
//         <div>
//           <h1 className="text-3xl font-bold tracking-tight text-white">Attendance <span className="text-orange-500">Logs</span></h1>
//           <p className="text-[10px] text-gray-500 font-mono tracking-[0.2em] uppercase mt-1">
//             Historical Records // Protocol: Enabled
//           </p>
//         </div>
//         <div className="flex items-center gap-4">
//           <div className="text-right">
//             <p className="text-[10px] text-gray-500 uppercase tracking-widest">Local Time</p>
//             <p className="text-xl font-mono font-bold text-orange-500 uppercase">
//               {currentTime.toLocaleTimeString([], { hour12: true })}
//             </p>
//           </div>
//           <div className="h-10 w-10 rounded-xl bg-gray-800 border border-white/10 flex items-center justify-center">
//             <User className="text-gray-400" size={20} />
//           </div>
//         </div>
//       </header>

//       {/* ACTIONS BAR */}
//       <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
//         <div className="flex bg-[#16171B] p-1 rounded-xl border border-white/5">
//           {filters.map((f) => (
//             <button
//               key={f}
//               onClick={() => setFilter(f)}
//               className={`px-6 py-2 rounded-lg text-xs font-bold transition-all ${
//                 filter === f 
//                   ? 'bg-orange-500 text-black shadow-lg shadow-orange-500/20' 
//                   : 'text-gray-500 hover:text-white'
//               }`}
//             >
//               {f}
//             </button>
//           ))}
//         </div>
        
//         <button
//           onClick={exportCSV}
//           className="flex items-center gap-2 bg-[#16171B] border border-white/10 text-white px-5 py-2.5 rounded-xl text-xs font-bold hover:bg-gray-800 hover:border-orange-500/50 transition-all active:scale-95"
//         >
//           <Download size={16} className="text-orange-500" />
//           Export Reports
//         </button>
//       </div>

//       {/* TABLE CONTAINER */}
//       <div className="bg-[#16171B] rounded-[2rem] border border-white/5 shadow-2xl overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left border-collapse">
//             <thead>
//               <tr className="text-[10px] text-gray-500 uppercase tracking-[0.2em] border-b border-white/5">
//                 <th className="px-8 py-6 font-bold"><div className="flex items-center gap-2"><Calendar size={14}/> Date</div></th>
//                 <th className="px-8 py-6 font-bold">Day</th>
//                 <th className="px-8 py-6 font-bold"><div className="flex items-center gap-2"><Clock size={14}/> Login</div></th>
//                 <th className="px-8 py-6 font-bold">Logout</th>
//                 <th className="px-8 py-6 font-bold">Total Hours</th>
//                 <th className="px-8 py-6 font-bold text-right"><div className="flex items-center justify-end gap-2"><Filter size={14}/> Status</div></th>
//               </tr>
//             </thead>
//             <tbody className="text-xs font-mono">
//               {filteredData.length > 0 ? filteredData.map((row, i) => (
//                 <tr 
//                   key={i} 
//                   className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors group"
//                 >
//                   <td className="px-8 py-5 font-bold text-white">{row.date}</td>
//                   <td className="px-8 py-5 text-gray-500">{row.day}</td>
//                   <td className="px-8 py-5 text-emerald-400/80">{row.login}</td>
//                   <td className="px-8 py-5 text-orange-400/80">{row.logout}</td>
//                   <td className="px-8 py-5 text-gray-300 font-bold">{row.hours}</td>
//                   <td className="px-8 py-5 text-right">
//                     <span className={`px-4 py-1.5 rounded-lg text-[9px] font-black tracking-tighter border ${
//                       row.status === 'PRESENT' 
//                         ? 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20' 
//                         : row.status === 'LATE'
//                         ? 'text-orange-500 bg-orange-500/10 border-orange-500/20'
//                         : 'text-red-500 bg-red-500/10 border-red-500/20'
//                     }`}>
//                       {row.status}
//                     </span>
//                   </td>
//                 </tr>
//               )) : (
//                 <tr>
//                   <td colSpan="6" className="px-8 py-20 text-center text-gray-500 italic">
//                     No records found matching the current filter.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Attendance;


// import React, { useState, useEffect } from 'react';
// import { Download, Calendar, Clock, Filter, User } from 'lucide-react';

// const PRIMARY = "#E0A23A";

// const Attendance = () => {
//   const [filter, setFilter] = useState('All');
//   const [attendanceData, setAttendanceData] = useState([]);
//   const [currentTime, setCurrentTime] = useState(new Date());

//   const filters = ['All', 'Present', 'Late', 'Leave'];

//   useEffect(() => {
//     const timer = setInterval(() => setCurrentTime(new Date()), 1000);
//     return () => clearInterval(timer);
//   }, []);

//   useEffect(() => {
//     const user = JSON.parse(localStorage.getItem("user"));
//     const attendance = JSON.parse(localStorage.getItem("attendance")) || [];

//     if (!user) return;

//     const userData = attendance.filter(a => a.email === user.email);

//     const formatted = userData.map(item => {
//       const login = item.inTime || "-";
//       const logout = item.outTime || "-";

//       let hours = "In Progress";

//       if (login !== "-" && logout !== "-") {
//         const parseTime = (t) => {
//           const [time, modifier] = t.split(' ');
//           let [hours, minutes] = time.split(':').map(Number);
//           if (modifier === 'PM' && hours < 12) hours += 12;
//           if (modifier === 'AM' && hours === 12) hours = 0;
//           return hours * 60 + minutes;
//         };

//         try {
//           const start = parseTime(login);
//           const end = parseTime(logout);
//           const diff = end - start;

//           if (diff > 0) {
//             const h = Math.floor(diff / 60);
//             const m = diff % 60;
//             hours = `${h}h ${m}m`;
//           }
//         } catch {
//           hours = "-";
//         }
//       }

//       const dateObj = new Date(item.date);
//       const day = dateObj.toLocaleDateString('en-US', { weekday: 'short' });

//       return {
//         date: item.date,
//         day,
//         login,
//         logout,
//         hours,
//         status: item.status
//       };
//     });

//     setAttendanceData(formatted.reverse());
//   }, []);

//   const filteredData = filter === 'All'
//     ? attendanceData
//     : attendanceData.filter(row => row.status === filter.toUpperCase());

//   const exportCSV = () => {
//     const headers = ["Date", "Day", "Login", "Logout", "Hours", "Status"];
//     const rows = filteredData.map(r => [r.date, r.day, r.login, r.logout, r.hours, r.status]);
//     const content = [headers, ...rows].map(e => e.join(",")).join("\n");

//     const blob = new Blob([content], { type: "text/csv" });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement("a");
//     a.href = url;
//     a.download = `Attendance_${new Date().toISOString().split('T')[0]}.csv`;
//     a.click();
//   };

//   return (
//     <div className="min-h-screen bg-[#0F1013] text-[#E4E4E7] p-6 lg:p-10">

//       {/* HEADER */}
//       <header className="flex flex-col md:flex-row justify-between mb-10 pb-6 border-b border-white/5 gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-white">
//             Attendance <span style={{ color: PRIMARY }}>Logs</span>
//           </h1>
//           <p className="text-[10px] text-gray-500 font-mono uppercase mt-1">
//             Historical Records // Protocol: Enabled
//           </p>
//         </div>

//         <div className="flex items-center gap-4">
//           <div className="text-right">
//             <p className="text-[10px] text-gray-500 uppercase">Local Time</p>
//             <p className="text-xl font-mono font-bold" style={{ color: PRIMARY }}>
//               {currentTime.toLocaleTimeString([], { hour12: true })}
//             </p>
//           </div>

//           <div className="h-10 w-10 rounded-xl bg-gray-800 border border-white/10 flex items-center justify-center">
//             <User className="text-gray-400" size={20} />
//           </div>
//         </div>
//       </header>

//       {/* FILTERS */}
//       <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">

//         <div className="flex bg-[#16171B] p-1 rounded-xl border border-white/5">
//           {filters.map((f) => (
//             <button
//               key={f}
//               onClick={() => setFilter(f)}
//               className="px-6 py-2 rounded-lg text-xs font-bold transition-all"
//               style={
//                 filter === f
//                   ? {
//                       backgroundColor: PRIMARY,
//                       color: "#000",
//                       boxShadow: "0 4px 15px rgba(224,162,58,0.2)"
//                     }
//                   : { color: "#888" }
//               }
//             >
//               {f}
//             </button>
//           ))}
//         </div>

//         <button
//           onClick={exportCSV}
//           className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition-all"
//           style={{
//             background: "#16171B",
//             border: "1px solid rgba(255,255,255,0.1)",
//           }}
//         >
//           <Download size={16} style={{ color: PRIMARY }} />
//           Export Reports
//         </button>

//       </div>

//       {/* TABLE */}
//       <div className="bg-[#16171B] rounded-[2rem] border border-white/5 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full">
//             <thead>
//               <tr className="text-[10px] text-gray-500 uppercase border-b border-white/5">
//                 <th className="px-8 py-6"><Calendar size={14} /> Date</th>
//                 <th className="px-8 py-6">Day</th>
//                 <th className="px-8 py-6"><Clock size={14} /> Login</th>
//                 <th className="px-8 py-6">Logout</th>
//                 <th className="px-8 py-6">Hours</th>
//                 <th className="px-8 py-6 text-right"><Filter size={14} /> Status</th>
//               </tr>
//             </thead>

//             <tbody className="text-xs">
//               {filteredData.map((row, i) => (
//                 <tr key={i} className="border-b border-white/5">

//                   <td className="px-8 py-5 text-white">{row.date}</td>
//                   <td className="px-8 py-5 text-gray-500">{row.day}</td>
//                   <td className="px-8 py-5 text-emerald-400">{row.login}</td>
//                   <td className="px-8 py-5" style={{ color: PRIMARY }}>{row.logout}</td>
//                   <td className="px-8 py-5 text-gray-300">{row.hours}</td>

//                   <td className="px-8 py-5 text-right">
//                     <span
//                       className="px-3 py-1 rounded-lg text-[10px] font-bold border"
//                       style={{
//                         color:
//                           row.status === "PRESENT"
//                             ? "#10B981"
//                             : row.status === "LATE"
//                             ? PRIMARY
//                             : "#EF4444",
//                         background:
//                           row.status === "PRESENT"
//                             ? "rgba(16,185,129,0.1)"
//                             : row.status === "LATE"
//                             ? "rgba(224,162,58,0.1)"
//                             : "rgba(239,68,68,0.1)"
//                       }}
//                     >
//                       {row.status}
//                     </span>
//                   </td>

//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>

//     </div>
//   );
// };

// export default Attendance;

import React, { useState, useEffect } from 'react';
import { Download, Calendar, Clock, Filter, User, ArrowUpRight, ArrowDownLeft, Timer } from 'lucide-react';

const PRIMARY = "#E0A23A"; // Zenskar Gold

const Attendance = () => {
  const [filter, setFilter] = useState('All');
  const [attendanceData, setAttendanceData] = useState([]);
  const [currentTime, setCurrentTime] = useState(new Date());

  const filters = ['All', 'Present', 'Late', 'Leave'];

  // ⏰ Real-time System Clock
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // 📊 Data Processing Engine
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    const attendance = JSON.parse(localStorage.getItem("attendance")) || [];

    if (!user) return;

    const userData = attendance.filter(a => a.email === user.email);

    const formatted = userData.map(item => {
      const login = item.inTime || "--:--";
      const logout = item.outTime || "--:--";
      let hours = "In Progress";

      if (item.inTime && item.outTime) {
        const parseTime = (t) => {
          const [time, modifier] = t.split(' ');
          let [hours, minutes] = time.split(':').map(Number);
          if (modifier === 'PM' && hours < 12) hours += 12;
          if (modifier === 'AM' && hours === 12) hours = 0;
          return hours * 60 + minutes;
        };

        try {
          const diff = parseTime(item.outTime) - parseTime(item.inTime);
          if (diff > 0) {
            hours = `${Math.floor(diff / 60)}h ${diff % 60}m`;
          }
        } catch { hours = "Error"; }
      }

      return {
        date: item.date,
        day: new Date(item.date).toLocaleDateString('en-US', { weekday: 'short' }),
        login,
        logout,
        hours,
        status: item.status || "PRESENT"
      };
    });

    setAttendanceData(formatted.reverse());
  }, []);

  const filteredData = filter === 'All'
    ? attendanceData
    : attendanceData.filter(row => row.status === filter.toUpperCase());

  const exportCSV = () => {
    const headers = ["Date", "Day", "Login", "Logout", "Hours", "Status"];
    const rows = filteredData.map(r => [r.date, r.day, r.login, r.logout, r.hours, r.status]);
    const content = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([content], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Zenskar_Attendance_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-[#0A0B0D] text-[#E4E4E7] p-6 lg:p-10 font-sans">
      
      {/* HEADER HUD */}
      <header className="flex flex-col md:flex-row justify-between mb-12 pb-8 border-b border-white/5 gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tighter text-white uppercase italic">
            Entry <span style={{ color: PRIMARY }}>Logs</span>
          </h1>
          <div className="flex items-center gap-3 mt-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <p className="text-[10px] text-gray-500 font-mono tracking-[0.3em] uppercase">
              Authenticated Archive // Terminal-04
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6 bg-white/[0.02] p-4 rounded-2xl border border-white/5">
          <div className="text-right">
            <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mb-1">Standard Time</p>
            <p className="text-2xl font-mono font-bold tracking-tighter" style={{ color: PRIMARY }}>
              {currentTime.toLocaleTimeString([], { hour12: true, hour: '2-digit', minute: '2-digit', second: '2-digit' })}
            </p>
          </div>
          <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-gray-800 to-gray-900 border border-white/10 flex items-center justify-center shadow-xl">
            <User className="text-gray-400" size={24} />
          </div>
        </div>
      </header>

      {/* CONTROL BAR */}
      <div className="flex flex-col xl:flex-row justify-between items-center mb-10 gap-6">
        <div className="flex bg-[#141518] p-1.5 rounded-2xl border border-white/10 w-full xl:w-auto overflow-x-auto">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all duration-300 whitespace-nowrap"
              style={filter === f ? {
                backgroundColor: PRIMARY,
                color: "#000",
                boxShadow: `0 10px 20px -5px ${PRIMARY}44`
              } : { color: "#555" }}
            >
              {f}
            </button>
          ))}
        </div>

        <button
          onClick={exportCSV}
          className="group flex items-center gap-3 px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border border-white/5 bg-[#141518] hover:bg-white hover:text-black active:scale-95"
        >
          <Download size={16} className="text-orange-500 group-hover:text-black" />
          Generate Report
        </button>
      </div>

      {/* DATAGRID */}
      <div className="bg-[#141518] rounded-[2.5rem] border border-white/5 shadow-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-[10px] text-gray-500 uppercase font-black tracking-[0.2em] bg-white/[0.01]">
                <th className="px-10 py-8 border-b border-white/5">Index / Date</th>
                <th className="px-10 py-8 border-b border-white/5">Session</th>
                <th className="px-10 py-8 border-b border-white/5 text-center">Duty Duration</th>
                <th className="px-10 py-8 border-b border-white/5 text-right">Verification</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-white/[0.03]">
              {filteredData.map((row, i) => (
                <tr key={i} className="group hover:bg-white/[0.02] transition-colors">
                  
                  {/* DATE & DAY */}
                  <td className="px-10 py-6">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-lg bg-black border border-white/10 flex flex-col items-center justify-center">
                        <span className="text-[10px] font-black text-orange-500">{row.day.toUpperCase()}</span>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white leading-none mb-1">{row.date}</p>
                        <p className="text-[9px] text-gray-600 font-mono">SEQ-00{attendanceData.length - i}</p>
                      </div>
                    </div>
                  </td>

                  {/* IN / OUT TIMES */}
                  <td className="px-10 py-6">
                    <div className="flex items-center gap-8">
                      <div className="flex items-center gap-2">
                        <ArrowDownLeft size={14} className="text-emerald-500 opacity-50" />
                        <div>
                          <p className="text-[8px] text-gray-600 uppercase font-bold">Punch In</p>
                          <p className="text-sm font-mono text-emerald-400">{row.login}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <ArrowUpRight size={14} className="text-orange-500 opacity-50" />
                        <div>
                          <p className="text-[8px] text-gray-600 uppercase font-bold">Punch Out</p>
                          <p className="text-sm font-mono" style={{ color: PRIMARY }}>{row.logout}</p>
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* HOURS CALC */}
                  <td className="px-10 py-6 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-black rounded-full border border-white/5 shadow-inner">
                      <Timer size={12} className="text-gray-500" />
                      <span className="text-xs font-black text-gray-300 tracking-tighter">{row.hours}</span>
                    </div>
                  </td>

                  {/* STATUS PILL */}
                  <td className="px-10 py-6 text-right">
                    <div className="inline-flex items-center gap-2">
                      <span
                        className="px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border transition-all"
                        style={{
                          borderColor: row.status === "PRESENT" ? "#10B98144" : row.status === "LATE" ? `${PRIMARY}44` : "#EF444444",
                          color: row.status === "PRESENT" ? "#10B981" : row.status === "LATE" ? PRIMARY : "#EF4444",
                          backgroundColor: row.status === "PRESENT" ? "#10B98111" : row.status === "LATE" ? `${PRIMARY}11` : "#EF444411"
                        }}
                      >
                        {row.status}
                      </span>
                    </div>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
          
          {filteredData.length === 0 && (
            <div className="py-24 text-center">
              <p className="text-gray-600 font-mono italic text-sm tracking-tighter">No encrypted records match current query.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Attendance;