// import React from 'react';
// import { Calendar, Info } from 'lucide-react';

// const LeavesPage = () => {
//   return (
//     <div className="min-h-screen bg-[#1A1B1F] text-[#E4E4E7] font-sans p-6 lg:p-10">
//       {/* --- HEADER --- */}
//       <header className="flex justify-between items-center mb-10 pb-6 border-b border-gray-800">
//         <div>
//           <h1 className="text-2xl font-bold tracking-tight text-white">Leaves</h1>
//           <p className="text-[10px] text-gray-500 tracking-[0.2em] font-mono mt-1 uppercase">
//             STARDATE: 2026-04-27 // STATUS: NOMINAL
//           </p>
//         </div>
//         <div className="flex items-center gap-4">
//           <div className="text-right">
//             <p className="text-[10px] text-gray-500 uppercase tracking-widest">Local Time</p>
//             <p className="text-xl font-mono font-bold text-white uppercase">12:22:43 AM</p>
//           </div>
//           <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus" className="w-10 h-10 rounded-lg grayscale" alt="Profile" />
//         </div>
//       </header>

//       <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
//         {/* LEFT COLUMN */}
//         <div className="lg:col-span-4 space-y-8">
//           {/* Available Balance Card */}
//           <div className="bg-[#232429] rounded-[2rem] p-8 border border-gray-800/50">
//             <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-4">Available Balance</p>
//             <div className="flex items-baseline gap-2 mb-6">
//               <h2 className="text-5xl font-bold text-orange-500">0.5</h2>
//               <span className="text-gray-500 text-lg">/ 1.0 CL</span>
//             </div>
//             <div className="space-y-3 text-[11px] uppercase tracking-wider">
//               <div className="flex justify-between text-gray-400"><span>Late arrivals</span> <span className="text-white font-mono">4</span></div>
//               <div className="flex justify-between text-gray-400"><span>CL deducted (late)</span> <span className="text-white font-mono">0.5</span></div>
//               <div className="flex justify-between text-gray-400"><span>Loss of Pay</span> <span className="text-white font-mono">0.0</span></div>
//             </div>
//           </div>

//           {/* Apply Leave Form */}
//           <div className="bg-[#232429] rounded-[2rem] p-8 border border-gray-800/50">
//             <div className="flex items-center gap-3 mb-6">
//               <Calendar className="text-orange-500" size={18} />
//               <h3 className="font-bold">Apply Casual Leave</h3>
//             </div>
//             <form className="space-y-6">
//               <div>
//                 <label className="text-[10px] text-gray-500 uppercase tracking-widest block mb-2 font-bold">Date</label>
//                 <div className="relative">
//                   <input type="text" defaultValue="29-04-2026" className="w-full bg-[#2D2E34] border border-gray-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none" />
//                   <Calendar className="absolute right-4 top-3.5 text-gray-500" size={16} />
//                 </div>
//               </div>
//               <div>
//                 <label className="text-[10px] text-gray-500 uppercase tracking-widest block mb-2 font-bold">Reason</label>
//                 <textarea placeholder="Brief reason..." className="w-full bg-[#2D2E34] border border-gray-700 rounded-xl px-4 py-3 text-sm text-white h-28 focus:outline-none resize-none" />
//               </div>
//               <button type="submit" className="w-full bg-[#F4A623] hover:bg-orange-400 text-black font-bold py-4 rounded-xl transition-all shadow-lg">
//                 Submit Request
//               </button>
//             </form>
//           </div>
//         </div>

//         {/* RIGHT COLUMN: Leave History */}
//         <div className="lg:col-span-8 bg-[#232429] rounded-[2rem] border border-gray-800/50 overflow-hidden flex flex-col">
//           <div className="p-8 border-b border-gray-800/50">
//             <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Leave History</p>
//           </div>
//           <div className="flex-1 flex flex-col items-center justify-center text-gray-600 p-10">
//              {/* Empty State Table Header */}
//              <div className="w-full grid grid-cols-5 text-[10px] uppercase tracking-[0.2em] mb-10 text-gray-500 px-4">
//                 <span>ID</span><span>Date</span><span>Type</span><span>Reason</span><span className="text-right">Days</span>
//              </div>
//              <p className="italic text-sm">No leave requests yet.</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LeavesPage;



// import React, { useEffect, useState } from 'react';
// import { Calendar } from 'lucide-react';

// const LeavesPage = () => {
//   const [time, setTime] = useState("");
//   const [leaveData, setLeaveData] = useState([]);
//   const [balance, setBalance] = useState(1);
//   const [lateCount, setLateCount] = useState(0);

//   const [form, setForm] = useState({
//     date: "",
//     reason: ""
//   });

//   // ⏰ Live time
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setTime(new Date().toLocaleTimeString());
//     }, 1000);
//     return () => clearInterval(interval);
//   }, []);

//   // 📊 Load data
//   useEffect(() => {
//     const user = JSON.parse(localStorage.getItem("user"));
//     const attendance = JSON.parse(localStorage.getItem("attendance")) || [];
//     const leaves = JSON.parse(localStorage.getItem("leaves")) || [];

//     if (!user) return;

//     const userAttendance = attendance.filter(a => a.email === user.email);
//     const userLeaves = leaves.filter(l => l.email === user.email);

//     // 🔢 Late count
//     const late = userAttendance.filter(a => a.status === "LATE").length;
//     setLateCount(late);

//     // 🎯 CL Logic
//     let cl = 1;
//     if (late >= 3) cl -= 0.5;

//     const usedCL = userLeaves.length * 0.5;
//     cl -= usedCL;

//     setBalance(cl < 0 ? 0 : cl);

//     setLeaveData(userLeaves);
//   }, []);

//   // 📝 Handle submit
//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (balance <= 0) {
//       alert("❌ No Casual Leave balance left");
//       return;
//     }

//     const user = JSON.parse(localStorage.getItem("user"));
//     const leaves = JSON.parse(localStorage.getItem("leaves")) || [];

//     const newLeave = {
//       id: "LV-" + Math.floor(1000 + Math.random() * 9000),
//       email: user.email,
//       date: form.date,
//       reason: form.reason,
//       type: "CL",
//       days: 0.5
//     };

//     leaves.push(newLeave);
//     localStorage.setItem("leaves", JSON.stringify(leaves));

//     alert("✅ Leave applied");

//     setForm({ date: "", reason: "" });
//     window.location.reload(); // refresh UI
//   };

//   return (
//     <div className="min-h-screen bg-[#1A1B1F] text-[#E4E4E7] font-sans p-6 lg:p-10">
      
//       {/* HEADER */}
//       <header className="flex justify-between items-center mb-10 pb-6 border-b border-gray-800">
//         <div>
//           <h1 className="text-2xl font-bold tracking-tight text-white">Leaves</h1>
//           <p className="text-[10px] text-gray-500 tracking-[0.2em] font-mono mt-1 uppercase">
//             STARDATE: 2026-04-27 // STATUS: NOMINAL
//           </p>
//         </div>
//         <div className="flex items-center gap-4">
//           <div className="text-right">
//             <p className="text-[10px] text-gray-500 uppercase tracking-widest">Local Time</p>
//             <p className="text-xl font-mono font-bold text-white uppercase">{time}</p>
//           </div>
//           <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus" className="w-10 h-10 rounded-lg grayscale" alt="Profile" />
//         </div>
//       </header>

//       <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
//         {/* LEFT */}
//         <div className="lg:col-span-4 space-y-8">
          
//           {/* BALANCE */}
//           <div className="bg-[#232429] rounded-[2rem] p-8 border border-gray-800/50">
//             <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-4">Available Balance</p>
//             <div className="flex items-baseline gap-2 mb-6">
//               <h2 className="text-5xl font-bold text-orange-500">{balance}</h2>
//               <span className="text-gray-500 text-lg">/ 1.0 CL</span>
//             </div>
//             <div className="space-y-3 text-[11px] uppercase tracking-wider">
//               <div className="flex justify-between text-gray-400"><span>Late arrivals</span> <span className="text-white font-mono">{lateCount}</span></div>
//               <div className="flex justify-between text-gray-400"><span>CL deducted (late)</span> <span className="text-white font-mono">{lateCount >= 3 ? 0.5 : 0}</span></div>
//               <div className="flex justify-between text-gray-400"><span>Loss of Pay</span> <span className="text-white font-mono">{balance <= 0 ? 0.5 : 0}</span></div>
//             </div>
//           </div>

//           {/* FORM */}
//           <div className="bg-[#232429] rounded-[2rem] p-8 border border-gray-800/50">
//             <div className="flex items-center gap-3 mb-6">
//               <Calendar className="text-orange-500" size={18} />
//               <h3 className="font-bold">Apply Casual Leave</h3>
//             </div>

//             <form className="space-y-6" onSubmit={handleSubmit}>
//               <div>
//                 <label className="text-[10px] text-gray-500 uppercase tracking-widest block mb-2 font-bold">Date</label>
//                 <input
//                   type="date"
//                   value={form.date}
//                   onChange={(e) => setForm({ ...form, date: e.target.value })}
//                   className="w-full bg-[#2D2E34] border border-gray-700 rounded-xl px-4 py-3 text-sm text-white"
//                 />
//               </div>

//               <div>
//                 <label className="text-[10px] text-gray-500 uppercase tracking-widest block mb-2 font-bold">Reason</label>
//                 <textarea
//                   value={form.reason}
//                   onChange={(e) => setForm({ ...form, reason: e.target.value })}
//                   placeholder="Brief reason..."
//                   className="w-full bg-[#2D2E34] border border-gray-700 rounded-xl px-4 py-3 text-sm text-white h-28 resize-none"
//                 />
//               </div>

//               <button type="submit" className="w-full bg-[#F4A623] hover:bg-orange-400 text-black font-bold py-4 rounded-xl">
//                 Submit Request
//               </button>
//             </form>
//           </div>
//         </div>

//         {/* RIGHT: HISTORY */}
//         <div className="lg:col-span-8 bg-[#232429] rounded-[2rem] border border-gray-800/50 overflow-hidden">
//           <div className="p-8 border-b border-gray-800/50">
//             <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Leave History</p>
//           </div>

//           <div className="p-6">
//             {leaveData.length === 0 ? (
//               <p className="text-gray-500 text-center">No leave requests yet.</p>
//             ) : (
//               <table className="w-full text-xs font-mono">
//                 <thead className="text-gray-500">
//                   <tr>
//                     <th>ID</th>
//                     <th>Date</th>
//                     <th>Type</th>
//                     <th>Reason</th>
//                     <th className="text-right">Days</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {leaveData.map((l, i) => (
//                     <tr key={i} className="border-t border-gray-800">
//                       <td>{l.id}</td>
//                       <td>{l.date}</td>
//                       <td>{l.type}</td>
//                       <td>{l.reason}</td>
//                       <td className="text-right">{l.days}</td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             )}
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default LeavesPage;

// import React, { useEffect, useState } from 'react';
// import { Calendar, AlertCircle, Clock, History, FileText } from 'lucide-react';

// const LeavesPage = () => {
//   const [time, setTime] = useState("");
//   const [leaveData, setLeaveData] = useState([]);
//   const [balance, setBalance] = useState(1);
//   const [lateCount, setLateCount] = useState(0);

//   const [form, setForm] = useState({
//     date: "",
//     reason: ""
//   });

//   // ⏰ Live clock (formatted)
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
//     }, 1000);
//     return () => clearInterval(interval);
//   }, []);

//   // 📊 Data loader
//   const loadData = () => {
//     const user = JSON.parse(localStorage.getItem("user"));
//     const attendance = JSON.parse(localStorage.getItem("attendance")) || [];
//     const leaves = JSON.parse(localStorage.getItem("leaves")) || [];

//     if (!user) return;

//     const userAttendance = attendance.filter(a => a.email === user.email);
//     const userLeaves = leaves.filter(l => l.email === user.email);

//     const late = userAttendance.filter(a => a.status === "LATE").length;
//     setLateCount(late);

//     // 🎯 Deduction Logic
//     let cl = 1;
//     if (late >= 3) cl -= 0.5; // Penalty for 3 late arrivals
//     const usedCL = userLeaves.reduce((acc, curr) => acc + curr.days, 0);
//     cl -= usedCL;

//     setBalance(Math.max(0, cl));
//     setLeaveData(userLeaves.reverse());
//   };

//   useEffect(() => {
//     loadData();
//   }, []);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!form.date || !form.reason) return alert("Please fill in all fields");
//     if (balance <= 0) return alert("❌ No Casual Leave balance remaining.");

//     const user = JSON.parse(localStorage.getItem("user"));
//     const leaves = JSON.parse(localStorage.getItem("leaves")) || [];

//     const newLeave = {
//       id: "LV-" + Math.floor(1000 + Math.random() * 9000),
//       email: user.email,
//       date: form.date,
//       reason: form.reason,
//       type: "CL",
//       days: 0.5, // Standard deduction per request in your logic
//       appliedAt: new Date().toISOString()
//     };

//     const updatedLeaves = [...leaves, newLeave];
//     localStorage.setItem("leaves", JSON.stringify(updatedLeaves));

//     setForm({ date: "", reason: "" });
//     loadData(); // Update UI without reload
//   };

//   return (
//     <div className="min-h-screen bg-[#0F1013] text-[#E4E4E7] font-sans p-6 lg:p-10">
      
//       {/* HEADER */}
//       <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 pb-6 border-b border-white/5">
//         <div>
//           <h1 className="text-3xl font-bold tracking-tight text-white">Personnel <span className="text-orange-500">Leaves</span></h1>
//           <p className="text-[10px] text-gray-500 font-mono tracking-[0.2em] uppercase mt-1">
//             UNIT ID: 04-2026 // STATUS: {balance > 0 ? "ELIGIBLE" : "RESTRICTED"}
//           </p>
//         </div>
//         <div className="flex items-center gap-6 mt-4 md:mt-0">
//           <div className="text-right">
//             <p className="text-[10px] text-gray-500 uppercase tracking-widest">Local Time</p>
//             <p className="text-xl font-mono font-bold text-white uppercase">{time}</p>
//           </div>
//           <div className="w-12 h-12 rounded-xl bg-gray-800 border border-white/10 flex items-center justify-center">
//             <FileText className="text-orange-500" size={24} />
//           </div>
//         </div>
//       </header>

//       <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
//         {/* LEFT COLUMN: BALANCE & FORM */}
//         <div className="lg:col-span-4 space-y-8">
          
//           {/* BALANCE CARD */}
//           <div className="bg-[#16171B] rounded-[2rem] p-8 border border-white/5 relative overflow-hidden group">
//             <div className="relative z-10">
//                 <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-4 flex items-center gap-2">
//                     <AlertCircle size={14} className="text-orange-500" /> Available Balance
//                 </p>
//                 <div className="flex items-baseline gap-2 mb-6">
//                     <h2 className="text-6xl font-bold text-white">{balance}</h2>
//                     <span className="text-gray-500 text-lg">/ 1.0 CL</span>
//                 </div>
//                 <div className="space-y-3 text-[11px] uppercase tracking-wider">
//                     <div className="flex justify-between text-gray-400 group-hover:text-gray-300 transition-colors">
//                         <span>Late arrivals logged</span> 
//                         <span className="text-white font-mono">{lateCount}</span>
//                     </div>
//                     <div className="flex justify-between text-gray-400 group-hover:text-gray-300 transition-colors">
//                         <span>Penalty Deductions</span> 
//                         <span className="text-orange-500 font-mono">{lateCount >= 3 ? "-0.5" : "0.0"}</span>
//                     </div>
//                 </div>
//             </div>
//             {/* Background Decorative Element */}
//             <div className="absolute -right-4 -bottom-4 opacity-5 pointer-events-none">
//                 <Clock size={120} />
//             </div>
//           </div>

//           {/* APPLICATION FORM */}
//           <div className="bg-[#16171B] rounded-[2rem] p-8 border border-white/5 shadow-xl">
//             <div className="flex items-center gap-3 mb-8">
//               <Calendar className="text-orange-500" size={20} />
//               <h3 className="font-bold text-lg">Request Leave</h3>
//             </div>

//             <form className="space-y-6" onSubmit={handleSubmit}>
//               <div className="space-y-2">
//                 <label className="text-[10px] text-gray-500 uppercase tracking-widest font-bold block ml-1">Effective Date</label>
//                 <input
//                   type="date"
//                   value={form.date}
//                   required
//                   onChange={(e) => setForm({ ...form, date: e.target.value })}
//                   className="w-full bg-[#1F2025] border border-white/5 rounded-xl px-4 py-4 text-sm text-white focus:outline-none focus:border-orange-500/50 transition-all"
//                 />
//               </div>

//               <div className="space-y-2">
//                 <label className="text-[10px] text-gray-500 uppercase tracking-widest font-bold block ml-1">Reason for Leave</label>
//                 <textarea
//                   value={form.reason}
//                   required
//                   onChange={(e) => setForm({ ...form, reason: e.target.value })}
//                   placeholder="Enter justification..."
//                   className="w-full bg-[#1F2025] border border-white/5 rounded-xl px-4 py-4 text-sm text-white h-32 resize-none focus:outline-none focus:border-orange-500/50 transition-all placeholder:text-gray-600"
//                 />
//               </div>

//               <button 
//                 type="submit" 
//                 disabled={balance <= 0}
//                 className={`w-full font-bold py-4 rounded-xl transition-all shadow-lg ${
//                     balance > 0 
//                     ? "bg-orange-500 hover:bg-orange-400 text-black active:scale-95" 
//                     : "bg-gray-800 text-gray-500 cursor-not-allowed"
//                 }`}
//               >
//                 Submit Request
//               </button>
//             </form>
//           </div>
//         </div>

//         {/* RIGHT COLUMN: HISTORY */}
//         <div className="lg:col-span-8 bg-[#16171B] rounded-[2rem] border border-white/5 overflow-hidden flex flex-col shadow-2xl">
//           <div className="p-8 border-b border-white/5 flex justify-between items-center bg-white/[0.01]">
//             <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold flex items-center gap-2">
//                 <History size={14} className="text-orange-500" /> Logged Leave History
//             </p>
//             <span className="text-[10px] text-gray-600 font-mono italic">Recent entries shown first</span>
//           </div>

//           <div className="flex-1 overflow-x-auto">
//             {leaveData.length === 0 ? (
//               <div className="flex flex-col items-center justify-center py-40 text-gray-600 gap-4">
//                 <FileText size={48} className="opacity-20" />
//                 <p className="italic text-sm">No leave records identified in local storage.</p>
//               </div>
//             ) : (
//               <table className="w-full text-left">
//                 <thead>
//                   <tr className="text-[10px] text-gray-500 uppercase tracking-[0.2em] border-b border-white/5">
//                     <th className="px-8 py-6 font-medium">Request ID</th>
//                     <th className="px-8 py-6 font-medium">Effective Date</th>
//                     <th className="px-8 py-6 font-medium">Type</th>
//                     <th className="px-8 py-6 font-medium">Justification</th>
//                     <th className="px-8 py-6 font-medium text-right">Units</th>
//                   </tr>
//                 </thead>
//                 <tbody className="text-xs font-mono divide-y divide-white/[0.02]">
//                   {leaveData.map((l, i) => (
//                     <tr key={i} className="hover:bg-white/[0.02] transition-colors group">
//                       <td className="px-8 py-5 text-gray-500 group-hover:text-white transition-colors">{l.id}</td>
//                       <td className="px-8 py-5 text-white font-bold">{l.date}</td>
//                       <td className="px-8 py-5">
//                         <span className="px-2 py-1 rounded bg-orange-500/10 border border-orange-500/20 text-orange-500 text-[10px]">
//                             {l.type}
//                         </span>
//                       </td>
//                       <td className="px-8 py-5 text-gray-400 max-w-[200px] truncate group-hover:text-gray-200 transition-colors">{l.reason}</td>
//                       <td className="px-8 py-5 text-right font-bold text-white">-{l.days}</td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             )}
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default LeavesPage;



// import React, { useEffect, useState } from 'react';
// import { Calendar, AlertCircle, Clock, History, FileText, ChevronRight, Timer } from 'lucide-react';

// const LeavesPage = () => {
//   const [time, setTime] = useState("");
//   const [leaveData, setLeaveData] = useState([]);
//   const [balance, setBalance] = useState(1);
//   const [lateCount, setLateCount] = useState(0);

//   const [form, setForm] = useState({
//     date: "",
//     reason: "",
//     type: "PERMISSION",
//     hours: 1
//   });

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setTime(new Date().toLocaleTimeString('en-GB', {
//         hour: '2-digit', minute: '2-digit', second: '2-digit'
//       }));
//     }, 1000);
//     return () => clearInterval(interval);
//   }, []);

//   const loadData = () => {
//     const user = JSON.parse(localStorage.getItem("user"));
//     const attendance = JSON.parse(localStorage.getItem("attendance")) || [];
//     const leaves = JSON.parse(localStorage.getItem("leaves")) || [];

//     if (!user) return;

//     const userAttendance = attendance.filter(a => a.email === user.email);
//     const userLeaves = leaves.filter(l => l.email === user.email);

//     const late = userAttendance.filter(a => a.status === "LATE").length;
//     setLateCount(late);

//     let cl = 1.0;
//     if (late >= 3) cl -= 0.5;
//     const usedCL = userLeaves.reduce((acc, curr) => acc + (curr.days || 0), 0);
//     cl -= usedCL;

//     setBalance(Math.max(0, cl));
//     setLeaveData(userLeaves.reverse());
//   };

//   useEffect(() => { loadData(); }, []);

//   const calculateDays = () => {
//     if (form.type === "FULL_DAY") return 1;
//     if (form.type === "HALF_DAY") return 0.5;
//     if (form.type === "PERMISSION") return form.hours > 1 ? 0.5 : 0;
//     return 0;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const deduction = calculateDays();

//     if (!form.date || !form.reason) return alert("All fields are mandatory.");
//     if (balance < deduction) return alert("❌ Insufficient CL Balance.");

//     const user = JSON.parse(localStorage.getItem("user"));
//     const leaves = JSON.parse(localStorage.getItem("leaves")) || [];

//     const newLeave = {
//       id: "LV-" + Math.floor(1000 + Math.random() * 9000),
//       email: user.email,
//       date: form.date,
//       reason: form.reason,
//       type: form.type,
//       hours: form.type === "PERMISSION" ? form.hours : null,
//       days: deduction,
//       appliedAt: new Date().toISOString()
//     };

//     localStorage.setItem("leaves", JSON.stringify([...leaves, newLeave]));
//     setForm({ date: "", reason: "", type: "PERMISSION", hours: 1 });
//     loadData();
//   };

//   return (
//     <div className="min-h-screen bg-[#0A0B0D] text-[#E4E4E7] font-sans p-6 lg:p-10 selection:bg-orange-500/30">
      
//       {/* --- HUD HEADER --- */}
//       <header className="flex justify-between items-center mb-12 border-b border-white/10 pb-8">
//         <div>
//           <div className="flex items-center gap-3 mb-1">
//             <div className={`h-2 w-2 rounded-full animate-pulse ${balance > 0 ? 'bg-emerald-500' : 'bg-red-500'}`} />
//             <h1 className="text-3xl font-black tracking-tighter uppercase">Leaves <span className="text-orange-500">&</span> Permissions</h1>
//           </div>
//           <p className="text-[10px] font-mono tracking-[0.3em] text-gray-500 uppercase">
//             System ID: LV-LOG-2026 // Access: {balance > 0 ? 'Verified' : 'Limited'}
//           </p>
//         </div>
//         <div className="hidden md:block text-right border-l border-white/10 pl-8">
//           <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-1">Standard Time</p>
//           <p className="text-2xl font-mono font-bold tracking-widest text-white">{time}</p>
//         </div>
//       </header>

//       <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

//         {/* --- LEFT: CONTROLS --- */}
//         <div className="lg:col-span-4 space-y-6">
          
//           {/* QUOTA CARD */}
//           <div className="bg-[#141519] border border-white/5 rounded-[2rem] p-8 relative overflow-hidden group">
//              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
//                 <FileText size={80} />
//              </div>
//              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-4">Available Quota</p>
//              <div className="flex items-baseline gap-2 mb-6">
//                 <h2 className="text-6xl font-black text-white">{balance.toFixed(1)}</h2>
//                 <span className="text-gray-500 font-mono">/ 1.0 CL</span>
//              </div>
//              <div className="flex justify-between items-center bg-black/40 p-4 rounded-2xl border border-white/5">
//                 <div className="flex items-center gap-3">
//                     <AlertCircle size={16} className={lateCount >=3 ? "text-red-500" : "text-orange-500"} />
//                     <span className="text-xs uppercase tracking-wider text-gray-400">Late Logs</span>
//                 </div>
//                 <span className="font-mono font-bold text-white">{lateCount}</span>
//              </div>
//           </div>

//           {/* APPLICATION FORM */}
//           <div className="bg-[#141519] border border-white/5 rounded-[2rem] p-8 shadow-2xl">
//             <h3 className="flex items-center gap-2 font-bold mb-8 uppercase tracking-widest text-sm">
//                 <Calendar size={18} className="text-orange-500" /> New Request
//             </h3>
            
//             <form onSubmit={handleSubmit} className="space-y-5">
//               <div className="space-y-2">
//                 <label className="text-[10px] uppercase font-bold text-gray-500 ml-1">Effective Date</label>
//                 <input
//                   type="date"
//                   value={form.date}
//                   onChange={(e) => setForm({ ...form, date: e.target.value })}
//                   className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-sm focus:outline-none focus:border-orange-500 transition-colors"
//                 />
//               </div>

//               <div className="space-y-2">
//                 <label className="text-[10px] uppercase font-bold text-gray-500 ml-1">Request Type</label>
//                 <select
//                   value={form.type}
//                   onChange={(e) => setForm({ ...form, type: e.target.value })}
//                   className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-sm focus:outline-none appearance-none"
//                 >
//                   <option value="PERMISSION">Short Permission</option>
//                   <option value="HALF_DAY">Half Day Leave</option>
//                   <option value="FULL_DAY">Full Day Leave</option>
//                 </select>
//               </div>

//               {form.type === "PERMISSION" && (
//                 <div className="space-y-2 animate-in fade-in slide-in-from-top-2">
//                   <label className="text-[10px] uppercase font-bold text-gray-500 ml-1 flex justify-between">
//                     Duration <span>{form.hours} Hours</span>
//                   </label>
//                   <input
//                     type="range"
//                     min="0.5" max="4" step="0.5"
//                     value={form.hours}
//                     onChange={(e) => setForm({ ...form, hours: Number(e.target.value) })}
//                     className="w-full accent-orange-500"
//                   />
//                   <p className="text-[9px] text-gray-600 text-center italic">Note: Permissions {'>'} 1hr deduct 0.5 CL</p>
//                 </div>
//               )}

//               <div className="space-y-2">
//                 <label className="text-[10px] uppercase font-bold text-gray-500 ml-1">Justification</label>
//                 <textarea
//                   placeholder="Reason for request..."
//                   value={form.reason}
//                   onChange={(e) => setForm({ ...form, reason: e.target.value })}
//                   className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-sm h-24 resize-none focus:outline-none focus:border-orange-500 transition-colors"
//                 />
//               </div>

//               <button className="w-full bg-orange-500 hover:bg-orange-600 text-black font-black uppercase tracking-widest p-5 rounded-xl transition-all active:scale-[0.98] shadow-lg shadow-orange-500/20 disabled:opacity-50 disabled:grayscale">
//                 Apply for {calculateDays()} CL
//               </button>
//             </form>
//           </div>
//         </div>

//         {/* --- RIGHT: HISTORY LOG --- */}
//         <div className="lg:col-span-8 bg-[#141519] border border-white/5 rounded-[2rem] flex flex-col overflow-hidden shadow-2xl">
//           <div className="p-8 border-b border-white/5 bg-white/[0.02] flex justify-between items-center">
//             <h3 className="flex items-center gap-2 font-bold uppercase tracking-widest text-sm text-gray-400">
//                 <History size={18} className="text-orange-500" /> Operational History
//             </h3>
//             <span className="text-[10px] font-mono text-gray-600">Total Requests: {leaveData.length}</span>
//           </div>

//           <div className="flex-1 overflow-y-auto max-h-[700px] scrollbar-hide">
//             {leaveData.length === 0 ? (
//                 <div className="flex flex-col items-center justify-center py-40 text-gray-600">
//                     <Clock size={48} className="mb-4 opacity-20" />
//                     <p className="italic font-mono text-sm tracking-tighter">No logs detected in local storage.</p>
//                 </div>
//             ) : (
//                 <div className="divide-y divide-white/5">
//                 {leaveData.map((l, i) => (
//                     <div key={i} className="p-6 hover:bg-white/[0.01] transition-colors flex items-center justify-between group">
//                     <div className="flex items-center gap-6">
//                         <div className="h-12 w-12 rounded-2xl bg-black border border-white/10 flex flex-col items-center justify-center leading-none">
//                             <span className="text-[10px] text-orange-500 font-bold mb-1 uppercase tracking-tighter">Day</span>
//                             <span className="text-lg font-black">{l.date.split('-')[2]}</span>
//                         </div>
//                         <div>
//                             <div className="flex items-center gap-2 mb-1">
//                                 <span className="text-white font-bold text-sm tracking-tight">{l.date}</span>
//                                 <ChevronRight size={14} className="text-gray-700" />
//                                 <span className="text-[10px] font-mono bg-orange-500/10 text-orange-400 px-2 py-0.5 rounded uppercase">{l.type.replace('_', ' ')}</span>
//                             </div>
//                             <p className="text-xs text-gray-500 line-clamp-1">{l.reason}</p>
//                         </div>
//                     </div>

//                     <div className="text-right">
//                         <div className="flex items-center justify-end gap-2 text-white font-mono font-black italic">
//                             {l.type === "PERMISSION" ? <Timer size={14} /> : <FileText size={14} />}
//                             {l.type === "PERMISSION" ? `${l.hours} HR` : `-${l.days} CL`}
//                         </div>
//                         <p className="text-[9px] text-gray-700 uppercase font-mono mt-1">Ref: {l.id}</p>
//                     </div>
//                     </div>
//                 ))}
//                 </div>
//             )}
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default LeavesPage;

import React, { useEffect, useState } from 'react';
import { Calendar, AlertCircle, Clock, History, FileText, ChevronRight, Timer } from 'lucide-react';

const LeavesPage = () => {
  const [time, setTime] = useState("");
  const [leaveData, setLeaveData] = useState([]);
  const [balance, setBalance] = useState(1);
  const [lateCount, setLateCount] = useState(0);

  const [form, setForm] = useState({
    date: "",
    reason: "",
    type: "PERMISSION",
    hours: 1
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString('en-GB', {
        hour: '2-digit', minute: '2-digit', second: '2-digit'
      }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const loadData = () => {
    const user = JSON.parse(localStorage.getItem("user"));
    const attendance = JSON.parse(localStorage.getItem("attendance")) || [];
    const leaves = JSON.parse(localStorage.getItem("leaves")) || [];

    if (!user) return;

    const userAttendance = attendance.filter(a => a.email === user.email);
    const userLeaves = leaves.filter(l => l.email === user.email);

    const late = userAttendance.filter(a => a.status === "LATE").length;
    setLateCount(late);

    let cl = 1.0;
    if (late >= 3) cl -= 0.5;
    const usedCL = userLeaves.reduce((acc, curr) => acc + (curr.days || 0), 0);
    cl -= usedCL;

    setBalance(Math.max(0, cl));
    setLeaveData(userLeaves.reverse());
  };

  useEffect(() => { loadData(); }, []);

  const calculateDays = () => {
    if (form.type === "FULL_DAY") return 1;
    if (form.type === "HALF_DAY") return 0.5;
    if (form.type === "PERMISSION") return form.hours > 1 ? 0.5 : 0;
    return 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const deduction = calculateDays();

    if (!form.date || !form.reason) return alert("All fields are mandatory.");
    if (balance < deduction) return alert("❌ Insufficient CL Balance.");

    const user = JSON.parse(localStorage.getItem("user"));
    const leaves = JSON.parse(localStorage.getItem("leaves")) || [];

    const newLeave = {
      id: "LV-" + Math.floor(1000 + Math.random() * 9000),
      email: user.email,
      date: form.date,
      reason: form.reason,
      type: form.type,
      hours: form.type === "PERMISSION" ? form.hours : null,
      days: deduction,
      appliedAt: new Date().toISOString()
    };

    localStorage.setItem("leaves", JSON.stringify([...leaves, newLeave]));
    setForm({ date: "", reason: "", type: "PERMISSION", hours: 1 });
    loadData();
  };

  return (
    <div className="min-h-screen bg-[#0A0B0D] text-[#E4E4E7] font-sans p-6 lg:p-10 selection:bg-[#E0A23A]/30">
      
      <header className="flex justify-between items-center mb-12 border-b border-white/10 pb-8">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <div className={`h-2 w-2 rounded-full animate-pulse ${balance > 0 ? 'bg-emerald-500' : 'bg-red-500'}`} />
            <h1 className="text-3xl font-black tracking-tighter uppercase">
              Leaves <span className="text-[#E0A23A]">&</span> Permissions
            </h1>
          </div>
          <p className="text-[10px] font-mono tracking-[0.3em] text-gray-500 uppercase">
            System ID: LV-LOG-2026 // Access: {balance > 0 ? 'Verified' : 'Limited'}
          </p>
        </div>
        <div className="hidden md:block text-right border-l border-white/10 pl-8">
          <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-1">Standard Time</p>
          <p className="text-2xl font-mono font-bold tracking-widest text-white">{time}</p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

        <div className="lg:col-span-4 space-y-6">
          
          <div className="bg-[#141519] border border-white/5 rounded-[2rem] p-8 relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <FileText size={80} />
             </div>
             <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-4">Available Quota</p>
             <div className="flex items-baseline gap-2 mb-6">
                <h2 className="text-6xl font-black text-white">{balance.toFixed(1)}</h2>
                <span className="text-gray-500 font-mono">/ 1.0 CL</span>
             </div>
             <div className="flex justify-between items-center bg-black/40 p-4 rounded-2xl border border-white/5">
                <div className="flex items-center gap-3">
                    <AlertCircle size={16} className={lateCount >=3 ? "text-red-500" : "text-[#E0A23A]"} />
                    <span className="text-xs uppercase tracking-wider text-gray-400">Late Logs</span>
                </div>
                <span className="font-mono font-bold text-white">{lateCount}</span>
             </div>
          </div>

          <div className="bg-[#141519] border border-white/5 rounded-[2rem] p-8 shadow-2xl">
            <h3 className="flex items-center gap-2 font-bold mb-8 uppercase tracking-widest text-sm">
                <Calendar size={18} className="text-[#E0A23A]" /> New Request
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-sm focus:outline-none focus:border-[#E0A23A]"
              />

              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-sm focus:outline-none"
              >
                <option value="PERMISSION">Short Permission</option>
                <option value="HALF_DAY">Half Day Leave</option>
                <option value="FULL_DAY">Full Day Leave</option>
              </select>

           {form.type === "PERMISSION" && (
  <div className="space-y-3 animate-in fade-in slide-in-from-top-2">
    
    {/* Label + Dynamic Count */}
    <div className="flex justify-between items-center">
      <label className="text-[10px] uppercase font-bold text-gray-500">
        Duration
      </label>
      <span className="text-sm font-bold text-[#E0A23A]">
        {form.hours} Hour{form.hours > 1 ? "s" : ""}
      </span>
    </div>

    {/* Range Slider */}
    <input
      type="range"
      min="0.5"
      max="4"
      step="0.5"
      value={form.hours}
      onChange={(e) =>
        setForm({ ...form, hours: Number(e.target.value) })
      }
      className="w-full accent-[#E0A23A]"
    />

    {/* Helper Text */}
    <p className="text-[9px] text-gray-600 text-center italic">
      {form.hours > 1
        ? "⚠ This will deduct 0.5 CL"
        : "No CL deduction"}
    </p>
  </div>
)}

              <textarea
                placeholder="Reason for request..."
                value={form.reason}
                onChange={(e) => setForm({ ...form, reason: e.target.value })}
                className="w-full bg-black/50 border border-white/10 rounded-xl p-4 text-sm h-24 resize-none focus:outline-none focus:border-[#E0A23A]"
              />

              <button className="w-full bg-[#E0A23A] hover:bg-[#c9912f] text-black font-black uppercase p-5 rounded-xl shadow-lg shadow-[#E0A23A]/20">
                Apply for {calculateDays()} CL
              </button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-8 bg-[#141519] border border-white/5 rounded-[2rem] flex flex-col overflow-hidden shadow-2xl">
          <div className="p-8 border-b border-white/5 bg-white/[0.02] flex justify-between items-center">
            <h3 className="flex items-center gap-2 font-bold uppercase tracking-widest text-sm text-gray-400">
                <History size={18} className="text-[#E0A23A]" /> Operational History
            </h3>
            <span className="text-[10px] font-mono text-gray-600">Total Requests: {leaveData.length}</span>
          </div>

          <div className="flex-1 overflow-y-auto">
            <div className="divide-y divide-white/5">
              {leaveData.map((l, i) => (
                <div key={i} className="p-6 flex justify-between">
                  <span className="text-[#E0A23A]">{l.type}</span>
                  <span className="text-white">{l.date}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default LeavesPage;