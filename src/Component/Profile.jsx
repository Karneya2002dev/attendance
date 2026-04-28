// import React from 'react';
// import { Mail, Briefcase, Building2, CalendarDays } from 'lucide-react';

// const ProfilePage = () => {
//   const employeeData = {
//     name: "Marcus Thorne",
//     id: "EMP-7729",
//     role: "Senior Engineer",
//     email: "marcus.thorne@zenskar.io",
//     department: "Engineering",
//     joined: "2022-03-14",
//     stats: [
//       { label: "Working Days", value: "22" },
//       { label: "Present", value: "17" },
//       { label: "CL Balance", value: "0.5" },
//       { label: "Late", value: "4" }
//     ]
//   };

//   return (
//     <div className="min-h-screen bg-[#1A1B1F] text-[#E4E4E7] font-sans p-6 lg:p-10">
//       {/* --- HEADER --- */}
//       <header className="flex justify-between items-center mb-10 pb-6 border-b border-gray-800">
//         <div>
//           <h1 className="text-2xl font-bold tracking-tight text-white">Profile</h1>
//           <p className="text-[10px] text-gray-500 tracking-[0.2em] font-mono mt-1 uppercase">
//             STARDATE: 2026-04-27 // STATUS: NOMINAL
//           </p>
//         </div>
//         <div className="flex items-center gap-4">
//           <div className="text-right">
//             <p className="text-[10px] text-gray-500 uppercase tracking-widest">Local Time</p>
//             <p className="text-xl font-mono font-bold text-white uppercase tracking-tight">12:26:33 AM</p>
//           </div>
//           <img 
//             src="https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus" 
//             className="w-10 h-10 rounded-lg grayscale border border-gray-700 bg-gray-800" 
//             alt="Profile" 
//           />
//         </div>
//       </header>

//       <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
//         {/* --- LEFT CARD: MAIN INFO --- */}
//         <div className="lg:col-span-8 bg-[#232429] rounded-[2rem] p-10 border border-gray-800/50 flex flex-col justify-between">
          
//           <div className="flex items-center gap-8 mb-12">
//             <div className="relative">
//               <img 
//                 src="https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus" 
//                 className="w-32 h-32 rounded-3xl grayscale bg-gray-800 border border-gray-700 p-1" 
//                 alt="Avatar Large" 
//               />
//             </div>
//             <div>
//               <p className="text-[10px] text-orange-500 font-mono tracking-widest mb-1">{employeeData.id}</p>
//               <h2 className="text-4xl font-bold text-white mb-1">{employeeData.name}</h2>
//               <p className="text-gray-500 text-lg">{employeeData.role}</p>
//             </div>
//           </div>

//           {/* Info Grid */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
//             <div className="bg-[#1A1B1F] border border-gray-800 p-5 rounded-2xl flex items-center gap-4 group hover:border-orange-500/30 transition-all">
//               <div className="p-3 bg-gray-800/50 rounded-xl text-orange-500"><Mail size={20} /></div>
//               <div>
//                 <p className="text-[9px] text-gray-500 uppercase tracking-widest font-bold mb-1">Email</p>
//                 <p className="text-sm font-medium text-gray-300">{employeeData.email}</p>
//               </div>
//             </div>

//             <div className="bg-[#1A1B1F] border border-gray-800 p-5 rounded-2xl flex items-center gap-4 group hover:border-orange-500/30 transition-all">
//               <div className="p-3 bg-gray-800/50 rounded-xl text-orange-500"><Briefcase size={20} /></div>
//               <div>
//                 <p className="text-[9px] text-gray-500 uppercase tracking-widest font-bold mb-1">Role</p>
//                 <p className="text-sm font-medium text-gray-300">{employeeData.role}</p>
//               </div>
//             </div>

//             <div className="bg-[#1A1B1F] border border-gray-800 p-5 rounded-2xl flex items-center gap-4 group hover:border-orange-500/30 transition-all">
//               <div className="p-3 bg-gray-800/50 rounded-xl text-orange-500"><Building2 size={20} /></div>
//               <div>
//                 <p className="text-[9px] text-gray-500 uppercase tracking-widest font-bold mb-1">Department</p>
//                 <p className="text-sm font-medium text-gray-300">{employeeData.department}</p>
//               </div>
//             </div>

//             <div className="bg-[#1A1B1F] border border-gray-800 p-5 rounded-2xl flex items-center gap-4 group hover:border-orange-500/30 transition-all">
//               <div className="p-3 bg-gray-800/50 rounded-xl text-orange-500"><CalendarDays size={20} /></div>
//               <div>
//                 <p className="text-[9px] text-gray-500 uppercase tracking-widest font-bold mb-1">Joined</p>
//                 <p className="text-sm font-medium text-gray-300 font-mono">{employeeData.joined}</p>
//               </div>
//             </div>
//           </div>

//           {/* Quick Stats Footer */}
//           <div className="border-t border-gray-800 pt-10 flex flex-wrap gap-12">
//             {employeeData.stats.map((stat, i) => (
//               <div key={i}>
//                 <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-2">{stat.label}</p>
//                 <p className="text-3xl font-bold text-gray-200">{stat.value}</p>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* --- RIGHT CARD: PERSONAL QR --- */}
//         <div className="lg:col-span-4 bg-[#232429] rounded-[2rem] border border-gray-800/50 p-10 flex flex-col items-center justify-center text-center">
//           <p className="text-[10px] text-orange-500 uppercase tracking-[0.3em] font-bold mb-12">Personal QR</p>
          
//           <div className="bg-white p-6 rounded-[2.5rem] mb-10 shadow-[0_0_60px_rgba(255,255,255,0.03)]">
//             <img 
//               src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${employeeData.id}`} 
//               alt="QR Code" 
//               className="w-56 h-56"
//             />
//           </div>

//           <p className="text-gray-500 text-xs tracking-wide max-w-[200px] leading-relaxed">
//             Use this code at the Zenskar scanner terminal.
//           </p>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default ProfilePage;


// import React, { useEffect, useState } from 'react';
// import { Mail, Briefcase, Building2, CalendarDays } from 'lucide-react';

// const ProfilePage = () => {
//   const [employeeData, setEmployeeData] = useState(null);
//   const [time, setTime] = useState("");

//   // ⏰ Live time
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setTime(new Date().toLocaleTimeString());
//     }, 1000);
//     return () => clearInterval(interval);
//   }, []);

//   useEffect(() => {
//     const user = JSON.parse(localStorage.getItem("user"));
//     const attendance = JSON.parse(localStorage.getItem("attendance")) || [];
//     const leaves = JSON.parse(localStorage.getItem("leaves")) || [];

//     if (!user) return;

//     const userAttendance = attendance.filter(a => a.email === user.email);
//     const userLeaves = leaves.filter(l => l.email === user.email);

//     // 📊 Stats
//     const workingDays = 22;

//     const presentDays = userAttendance.filter(
//       a => a.status === "PRESENT" || a.status === "LATE"
//     ).length;

//     const lateDays = userAttendance.filter(
//       a => a.status === "LATE"
//     ).length;

//     // 🎯 CL Logic
//     let cl = 1;
//     if (lateDays >= 3) cl -= 0.5;

//     const usedCL = userLeaves.length * 0.5;
//     cl -= usedCL;

//     if (cl < 0) cl = 0;

//     setEmployeeData({
//       name: user.name || "Employee",
//       id: user.employee_code,
//       role: user.role || "Employee",
//       email: user.email,
//       department: user.department || "General",
//       joined: user.createdAt ? user.createdAt.split("T")[0] : "2026-01-01",
//       stats: [
//         { label: "Working Days", value: workingDays },
//         { label: "Present", value: presentDays },
//         { label: "CL Balance", value: cl },
//         { label: "Late", value: lateDays }
//       ]
//     });
//   }, []);

//   if (!employeeData) return null;

//   return (
//     <div className="min-h-screen bg-[#1A1B1F] text-[#E4E4E7] font-sans p-6 lg:p-10">
      
//       {/* HEADER */}
//       <header className="flex justify-between items-center mb-10 pb-6 border-b border-gray-800">
//         <div>
//           <h1 className="text-2xl font-bold tracking-tight text-white">Profile</h1>
//           <p className="text-[10px] text-gray-500 tracking-[0.2em] font-mono mt-1 uppercase">
//             STARDATE: 2026-04-27 // STATUS: NOMINAL
//           </p>
//         </div>
//         <div className="flex items-center gap-4">
//           <div className="text-right">
//             <p className="text-[10px] text-gray-500 uppercase tracking-widest">Local Time</p>
//             <p className="text-xl font-mono font-bold text-white uppercase tracking-tight">{time}</p>
//           </div>
//           <img 
//             src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${employeeData.name}`} 
//             className="w-10 h-10 rounded-lg grayscale border border-gray-700 bg-gray-800" 
//             alt="Profile" 
//           />
//         </div>
//       </header>

//       <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
//         {/* LEFT CARD */}
//         <div className="lg:col-span-8 bg-[#232429] rounded-[2rem] p-10 border border-gray-800/50 flex flex-col justify-between">
          
//           <div className="flex items-center gap-8 mb-12">
//             <img 
//               src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${employeeData.name}`} 
//               className="w-32 h-32 rounded-3xl grayscale bg-gray-800 border border-gray-700 p-1" 
//               alt="Avatar" 
//             />
//             <div>
//               <p className="text-[10px] text-orange-500 font-mono tracking-widest mb-1">{employeeData.id}</p>
//               <h2 className="text-4xl font-bold text-white mb-1">{employeeData.name}</h2>
//               <p className="text-gray-500 text-lg">{employeeData.role}</p>
//             </div>
//           </div>

//           {/* INFO GRID */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
//             <InfoCard icon={<Mail size={20} />} label="Email" value={employeeData.email} />
//             <InfoCard icon={<Briefcase size={20} />} label="Role" value={employeeData.role} />
//             <InfoCard icon={<Building2 size={20} />} label="Department" value={employeeData.department} />
//             <InfoCard icon={<CalendarDays size={20} />} label="Joined" value={employeeData.joined} />
//           </div>

//           {/* STATS */}
//           <div className="border-t border-gray-800 pt-10 flex flex-wrap gap-12">
//             {employeeData.stats.map((stat, i) => (
//               <div key={i}>
//                 <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-2">{stat.label}</p>
//                 <p className="text-3xl font-bold text-gray-200">{stat.value}</p>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* RIGHT QR */}
//         <div className="lg:col-span-4 bg-[#232429] rounded-[2rem] border border-gray-800/50 p-10 flex flex-col items-center justify-center text-center">
//           <p className="text-[10px] text-orange-500 uppercase tracking-[0.3em] font-bold mb-12">Personal QR</p>
          
//           <div className="bg-white p-6 rounded-[2.5rem] mb-10">
//             <img 
//               src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${employeeData.id}`} 
//               alt="QR Code" 
//               className="w-56 h-56"
//             />
//           </div>

//           <p className="text-gray-500 text-xs max-w-[200px]">
//             Use this code at the scanner terminal.
//           </p>
//         </div>

//       </div>
//     </div>
//   );
// };

// // 🔹 Reusable Info Card (no UI change, just cleaner)
// const InfoCard = ({ icon, label, value }) => (
//   <div className="bg-[#1A1B1F] border border-gray-800 p-5 rounded-2xl flex items-center gap-4">
//     <div className="p-3 bg-gray-800/50 rounded-xl text-orange-500">{icon}</div>
//     <div>
//       <p className="text-[9px] text-gray-500 uppercase tracking-widest font-bold mb-1">{label}</p>
//       <p className="text-sm font-medium text-gray-300">{value}</p>
//     </div>
//   </div>
// );

// export default ProfilePage;

import React, { useEffect, useState } from 'react';
import { Mail, Briefcase, Building2, CalendarDays, ShieldCheck } from 'lucide-react';

const ProfilePage = () => {
  const [employeeData, setEmployeeData] = useState(null);
  const [time, setTime] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString([], { hour12: true }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    const attendance = JSON.parse(localStorage.getItem("attendance")) || [];
    const leaves = JSON.parse(localStorage.getItem("leaves")) || [];

    if (!user) {
      setLoading(false);
      return;
    }

    const userAttendance = attendance.filter(a => a.email === user.email);
    const userLeaves = leaves.filter(l => l.email === user.email);

    const workingDays = 22;
    const presentDays = userAttendance.filter(a => a.status === "PRESENT" || a.status === "LATE").length;
    const lateDays = userAttendance.filter(a => a.status === "LATE").length;

    // 🎯 CL + LOP Logic
    let clBalance = 1.0;
    let lop = 0;

    // Late penalty
    if (lateDays >= 3) clBalance -= 0.5;

    const usedCL = userLeaves.reduce((sum, leave) => sum + (leave.days || 0.5), 0);

    if (usedCL <= clBalance) {
      clBalance = clBalance - usedCL;
    } else {
      // CL exhausted → remaining goes to LOP
      lop = (usedCL - clBalance);
      clBalance = 0;
    }

    setEmployeeData({
      name: user.name || "Personnel",
      id: user.employee_code || "UNASSIGNED",
      role: user.role || "Specialist",
      email: user.email,
      department: user.department || "Operations",
      joined: user.createdAt ? user.createdAt.split("T")[0] : "2026-01-01",
      stats: [
        { label: "Working Days", value: workingDays, color: "text-gray-400" },
        { label: "Present", value: presentDays, color: "text-emerald-500" },
        { label: "CL Balance", value: clBalance.toFixed(1), color: "text-[#E0A23A]" },
        { label: "Late Logs", value: lateDays, color: "text-red-400" },
        { label: "Loss of Pay", value: lop.toFixed(1), color: "text-red-500" } // ✅ NEW
      ]
    });

    setLoading(false);
  }, []);

  if (loading) return <div className="min-h-screen bg-[#0F1013] flex items-center justify-center font-mono text-[#E0A23A]">INITIALIZING SECURE LINK...</div>;
  if (!employeeData) return <div className="min-h-screen bg-[#0F1013] flex items-center justify-center font-mono text-red-500">ERROR: NO USER DATA FOUND</div>;

  return (
    <div className="min-h-screen bg-[#0F1013] text-[#E4E4E7] font-sans p-6 lg:p-10">
      
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 pb-6 border-b border-white/5 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Profile <span className="text-[#E0A23A]">Manifest</span>
          </h1>
          <p className="text-[10px] text-gray-500 tracking-[0.2em] font-mono mt-1 uppercase">
            SECURE ACCESS // STARDATE: 2026-04-27
          </p>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-right">
            <p className="text-[10px] text-gray-500 uppercase tracking-widest">System Time</p>
            <p className="text-xl font-mono font-bold text-white uppercase">{time}</p>
          </div>
          <div className="h-12 w-12 rounded-xl bg-gray-800 border border-white/10 flex items-center justify-center">
            <ShieldCheck className="text-emerald-500" size={24} />
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        <div className="lg:col-span-8 bg-[#16171B] rounded-[2.5rem] p-10 border border-white/5 shadow-2xl flex flex-col justify-between">
          
          <div className="flex flex-col md:flex-row items-center md:items-start gap-10 mb-16">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-[#E0A23A] to-red-600 rounded-[2.5rem] blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
              <img 
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${employeeData.name}`} 
                className="relative w-40 h-40 rounded-[2.5rem] grayscale bg-gray-900 border border-white/10 p-2" 
                alt="Identity Avatar" 
              />
            </div>
            <div className="text-center md:text-left">
              <p className="text-xs text-[#E0A23A] font-mono tracking-[0.3em] mb-2 uppercase">{employeeData.id}</p>
              <h2 className="text-5xl font-black text-white mb-2 tracking-tighter">{employeeData.name}</h2>
              <p className="text-gray-500 text-xl font-medium tracking-wide">{employeeData.role}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-16">
            <InfoCard icon={<Mail size={18} />} label="Communications" value={employeeData.email} />
            <InfoCard icon={<Briefcase size={18} />} label="Designation" value={employeeData.role} />
            <InfoCard icon={<Building2 size={18} />} label="Division" value={employeeData.department} />
            <InfoCard icon={<CalendarDays size={18} />} label="Commissioned" value={employeeData.joined} />
          </div>

          <div className="border-t border-white/5 pt-10 grid grid-cols-2 md:grid-cols-5 gap-8">
            {employeeData.stats.map((stat, i) => (
              <div key={i} className="group">
                <p className="text-[10px] text-gray-500 uppercase tracking-widest font-black mb-2 group-hover:text-[#E0A23A] transition-colors">
                  {stat.label}
                </p>
                <p className={`text-4xl font-black tracking-tighter ${stat.color}`}>{stat.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 bg-[#16171B] rounded-[2.5rem] border border-white/5 p-12 flex flex-col items-center justify-center text-center shadow-2xl relative overflow-hidden">
          
          <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
          
          <p className="text-xs text-[#E0A23A] uppercase tracking-[0.4em] font-black mb-12 relative z-10">Access Token</p>
          
          <div className="bg-white p-6 rounded-[2.5rem] mb-12 relative z-10 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            <img 
              src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${employeeData.id}&color=16171b`} 
              alt="QR Identity Token" 
              className="w-56 h-56"
            />
          </div>

          <div className="relative z-10">
            <p className="text-gray-400 text-sm font-medium mb-2 tracking-tight">Scanner Terminal ID-7</p>
            <p className="text-gray-600 text-[10px] uppercase tracking-widest leading-relaxed px-6">
              Present this digital token at any Zenskar terminal to authenticate site access.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

const InfoCard = ({ icon, label, value }) => (
  <div className="bg-[#1F2025] border border-white/[0.03] p-6 rounded-2xl flex items-center gap-5 group hover:bg-[#25262B] hover:border-[#E0A23A]/20 transition-all duration-300">
    <div className="p-3 bg-gray-800/80 rounded-xl text-[#E0A23A] group-hover:scale-110 transition-transform">{icon}</div>
    <div className="overflow-hidden">
      <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-1">{label}</p>
      <p className="text-sm font-bold text-gray-200 truncate">{value}</p>
    </div>
  </div>
);

export default ProfilePage;