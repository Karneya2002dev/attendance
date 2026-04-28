// import React, { useState } from 'react';
// import { Scan, TrendingUp } from 'lucide-react';

// const QRScanner = () => {
//   const [employeeId, setEmployeeId] = useState('EMP-7729');
//   const demoIds = ['EMP-7729', 'EMP-9012', 'EMP-1104', 'EMP-3345'];

//   return (
//     <div className="min-h-screen bg-[#1A1B1F] text-[#E4E4E7] font-sans p-6 lg:p-10">
      
//       {/* --- HEADER --- */}
//       <header className="flex justify-between items-center mb-10 pb-6 border-b border-gray-800">
//         <div>
//           <h1 className="text-2xl font-bold tracking-tight text-white">QR Scanner</h1>
//           <p className="text-[10px] text-gray-500 tracking-[0.2em] font-mono mt-1 uppercase">
//             STARDATE: 2026-04-27 // STATUS: NOMINAL
//           </p>
//         </div>
//         <div className="flex items-center gap-4">
//           <div className="text-right">
//             <p className="text-[10px] text-gray-500 uppercase tracking-widest">Local Time</p>
//             <p className="text-xl font-mono font-bold text-white uppercase">12:04:47 AM</p>
//           </div>
//           <img 
//             src="https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus" 
//             alt="Profile" 
//             className="w-10 h-10 rounded-lg bg-gray-800 border border-gray-700 grayscale" 
//           />
//         </div>
//       </header>

//       {/* --- MAIN CONTENT --- */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
        
//         {/* LEFT CARD: Your Access Code */}
//         <div className="bg-[#232429] rounded-[2rem] border border-gray-800/50 p-12 flex flex-col items-center justify-center text-center">
//           <div className="self-start mb-8 text-left">
//              <p className="text-[10px] text-orange-500 uppercase tracking-[0.2em] font-bold mb-2">Your Access Code</p>
//              <h2 className="text-2xl font-bold text-white">Marcus Thorne</h2>
//              <p className="text-gray-500 text-sm">EMP-7729</p>
//           </div>

//           {/* QR Code Container */}
//           <div className="bg-white p-6 rounded-[2rem] mb-10 shadow-[0_0_50px_rgba(255,255,255,0.05)]">
//             <img 
//               src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=EMP-7729" 
//               alt="QR Code" 
//               className="w-48 h-48"
//             />
//           </div>

//           <p className="text-gray-500 text-[11px] leading-relaxed max-w-[240px]">
//             Present this code at any Zenskar terminal to register attendance.
//           </p>
//         </div>

//         {/* RIGHT CARD: Simulated Scanner */}
//         <div className="bg-[#232429] rounded-[2rem] border border-gray-800/50 p-12 flex flex-col">
//           <div className="mb-8">
//              <p className="text-[10px] text-orange-500 uppercase tracking-[0.2em] font-bold mb-2">Authentication Portal</p>
//              <h2 className="text-2xl font-bold text-white">Simulated Scanner</h2>
//              <p className="text-gray-500 text-sm mt-1">Enter or paste an employee ID to simulate a QR scan.</p>
//           </div>

//           {/* Scanner Viewfinder Box */}
//           <div className="flex-1 min-h-[250px] bg-[#1A1B1F] rounded-3xl border border-gray-800 flex items-center justify-center relative overflow-hidden mb-8">
//             {/* Animated Laser Line */}
//             <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-orange-500 to-transparent animate-scan-line z-10 shadow-[0_0_15px_#f97316]" />
            
//             <div className="relative">
//               <Scan size={64} className="text-orange-500/20" strokeWidth={1} />
//               <div className="absolute inset-0 flex items-center justify-center">
//                 <div className="w-12 h-12 border-2 border-orange-500/40 rounded-lg"></div>
//               </div>
//             </div>
//           </div>

//           {/* Input Section */}
//           <div className="space-y-6">
//             <div className="flex gap-3">
//               <input 
//                 type="text" 
//                 value={employeeId}
//                 onChange={(e) => setEmployeeId(e.target.value)}
//                 className="flex-1 bg-[#2D2E34] border border-gray-700 rounded-xl px-5 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors font-mono"
//               />
//               <button className="bg-[#F4A623] hover:bg-orange-400 text-black font-bold px-8 rounded-xl transition-all shadow-lg active:scale-95">
//                 Scan
//               </button>
//             </div>

//             {/* Quick Select IDs */}
//             <div className="flex flex-wrap gap-2">
//               {demoIds.map((id) => (
//                 <button 
//                   key={id}
//                   onClick={() => setEmployeeId(id)}
//                   className="bg-[#1A1B1F] hover:bg-gray-800 border border-gray-800 text-[10px] text-gray-400 px-3 py-1.5 rounded-lg transition-colors font-mono uppercase tracking-wider"
//                 >
//                   {id}
//                 </button>
//               ))}
//             </div>
//           </div>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default QRScanner;

// import React, { useState } from 'react';
// import { Scan } from 'lucide-react';

// const QRScanner = () => {
//   const [employeeId, setEmployeeId] = useState('EMP-7729');
//   const [message, setMessage] = useState('');

//   const demoIds = ['EMP-7729', 'EMP-9012', 'EMP-1104', 'EMP-3345'];

//   const handleScan = () => {
//     const users = JSON.parse(localStorage.getItem("users")) || [];
//     const attendance = JSON.parse(localStorage.getItem("attendance")) || [];

//     // 🔍 Find user
//     const user = users.find(u => u.employee_code === employeeId);

//     if (!user) {
//       setMessage("❌ Invalid Employee ID");
//       return;
//     }

//     const today = new Date().toISOString().split("T")[0];
//     const now = new Date();

//     const time = now.toLocaleTimeString([], {
//       hour: '2-digit',
//       minute: '2-digit'
//     });

//     // 🔍 Check existing entry
//     const existing = attendance.find(
//       a => a.email === user.email && a.date === today
//     );

//     if (!existing) {
//       // ✅ CHECK-IN
//       const isLate =
//         now.getHours() > 9 ||
//         (now.getHours() === 9 && now.getMinutes() > 30);

//       const newEntry = {
//         email: user.email,
//         employee_code: user.employee_code,
//         date: today,
//         inTime: time,
//         outTime: "-",
//         status: isLate ? "LATE" : "PRESENT"
//       };

//       attendance.push(newEntry);
//       localStorage.setItem("attendance", JSON.stringify(attendance));

//       setMessage(`✅ Check-IN (${isLate ? "LATE" : "ON TIME"})`);
//     } else {
//       // 👋 CHECK-OUT
//       existing.outTime = time;
//       localStorage.setItem("attendance", JSON.stringify(attendance));

//       setMessage("👋 Check-OUT Successful");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-[#1A1B1F] text-[#E4E4E7] font-sans p-6 lg:p-10">
      
//       {/* HEADER */}
//       <header className="flex justify-between items-center mb-10 pb-6 border-b border-gray-800">
//         <div>
//           <h1 className="text-2xl font-bold text-white">QR Scanner</h1>
//         </div>
//       </header>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
        
//         {/* LEFT CARD */}
//         <div className="bg-[#232429] rounded-[2rem] p-12 text-center">
//           <h2 className="text-white mb-2">Your Access Code</h2>
//           <p className="text-gray-500 mb-6">{employeeId}</p>

//           <div className="bg-white p-6 rounded-xl mb-6">
//             <img 
//               src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${employeeId}`} 
//               alt="QR" 
//             />
//           </div>

//           <p className="text-gray-500 text-xs">
//             Present this code at terminal
//           </p>
//         </div>

//         {/* RIGHT CARD */}
//         <div className="bg-[#232429] rounded-[2rem] p-12">
          
//           <div className="mb-6">
//             <h2 className="text-white">Simulated Scanner</h2>
//           </div>

//           <div className="space-y-6">
//             <div className="flex gap-3">
//               <input 
//                 type="text" 
//                 value={employeeId}
//                 onChange={(e) => setEmployeeId(e.target.value)}
//                 className="flex-1 bg-[#2D2E34] border border-gray-700 rounded-xl px-5 py-3 text-white"
//               />
//               <button 
//                 onClick={handleScan}
//                 className="bg-orange-500 px-6 rounded-xl text-black font-bold"
//               >
//                 Scan
//               </button>
//             </div>

//             {/* Quick IDs */}
//             <div className="flex flex-wrap gap-2">
//               {demoIds.map((id) => (
//                 <button 
//                   key={id}
//                   onClick={() => setEmployeeId(id)}
//                   className="bg-[#1A1B1F] border border-gray-800 text-xs px-3 py-1 rounded-lg"
//                 >
//                   {id}
//                 </button>
//               ))}
//             </div>

//             {/* RESULT MESSAGE */}
//             {message && (
//               <div className="text-center text-orange-400 font-semibold">
//                 {message}
//               </div>
//             )}
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default QRScanner;

// import React, { useEffect, useState } from 'react';
// import { Scan } from 'lucide-react';

// const QRScanner = () => {
//   const [employeeId, setEmployeeId] = useState('');
//   const [message, setMessage] = useState('');
//   const [user, setUser] = useState(null);

//   // 🔐 Load logged-in user
//   useEffect(() => {
//     const loggedUser = JSON.parse(localStorage.getItem("user"));
//     if (loggedUser) {
//       setUser(loggedUser);
//       setEmployeeId(loggedUser.employee_code);
//     }
//   }, []);

//   const handleScan = () => {
//     const attendance = JSON.parse(localStorage.getItem("attendance")) || [];

//     if (!user) {
//       setMessage("❌ User not logged in");
//       return;
//     }

//     const today = new Date().toISOString().split("T")[0];
//     const now = new Date();

//     const time = now.toLocaleTimeString([], {
//       hour: '2-digit',
//       minute: '2-digit'
//     });

//     const existing = attendance.find(
//       a => a.email === user.email && a.date === today
//     );

//     if (!existing) {
//       const isLate =
//         now.getHours() > 9 ||
//         (now.getHours() === 9 && now.getMinutes() > 30);

//       const newEntry = {
//         email: user.email,
//         employee_code: user.employee_code,
//         date: today,
//         inTime: time,
//         outTime: "-",
//         status: isLate ? "LATE" : "PRESENT"
//       };

//       attendance.push(newEntry);
//       localStorage.setItem("attendance", JSON.stringify(attendance));

//       setMessage(`✅ Check-IN (${isLate ? "LATE" : "ON TIME"})`);
//     } else {
//       existing.outTime = time;
//       localStorage.setItem("attendance", JSON.stringify(attendance));

//       setMessage("👋 Check-OUT Successful");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-[#1A1B1F] text-[#E4E4E7] font-sans p-6 lg:p-10">
      
//       {/* HEADER */}
//       <header className="flex justify-between items-center mb-10 pb-6 border-b border-gray-800">
//         <h1 className="text-2xl font-bold text-white">QR Scanner</h1>
//       </header>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
        
//         {/* LEFT CARD */}
//         <div className="bg-[#232429] rounded-[2rem] p-12 text-center">
//           <h2 className="text-white mb-2">Your Access Code</h2>
//           <p className="text-gray-500 mb-6">{employeeId}</p>

//           <div className="bg-white p-6 rounded-xl mb-6">
//             <img 
//               src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${employeeId}`} 
//               alt="QR" 
//             />
//           </div>

//           <p className="text-gray-500 text-xs">
//             Present this code at terminal
//           </p>
//         </div>

//         {/* RIGHT CARD */}
//         <div className="bg-[#232429] rounded-[2rem] p-12">
          
//           <div className="mb-6">
//             <h2 className="text-white">Scanner</h2>
//           </div>

//           <div className="space-y-6">
//             <div className="flex gap-3">
//               <input 
//                 type="text" 
//                 value={employeeId}
//                 disabled   // 🔒 LOCKED
//                 className="flex-1 bg-[#2D2E34] border border-gray-700 rounded-xl px-5 py-3 text-white opacity-60 cursor-not-allowed"
//               />
//               <button 
//                 onClick={handleScan}
//                 className="bg-orange-500 px-6 rounded-xl text-black font-bold"
//               >
//                 Scan
//               </button>
//             </div>

//             {/* RESULT */}
//             {message && (
//               <div className="text-center text-orange-400 font-semibold">
//                 {message}
//               </div>
//             )}
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default QRScanner;

// import React, { useEffect, useState } from 'react';
// import { Scan, CheckCircle2, LogOut, Clock, ShieldCheck } from 'lucide-react';

// const QRScanner = () => {
//   const [employeeId, setEmployeeId] = useState('');
//   const [message, setMessage] = useState({ text: '', type: '' });
//   const [user, setUser] = useState(null);
//   const [isScanning, setIsScanning] = useState(false);
//   const [lastAction, setLastAction] = useState(null);

//   useEffect(() => {
//     const loggedUser = JSON.parse(localStorage.getItem("user"));
//     if (loggedUser) {
//       setUser(loggedUser);
//       setEmployeeId(loggedUser.employee_code);
//     }
//   }, []);

//   const handleScan = () => {
//     if (!user) {
//       setMessage({ text: "❌ User not logged in", type: "error" });
//       return;
//     }

//     setIsScanning(true);

//     // Simulate "Processing" Delay for UX
//     setTimeout(() => {
//       const attendance = JSON.parse(localStorage.getItem("attendance")) || [];
//       const today = new Date().toISOString().split("T")[0];
//       const now = new Date();
//       const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

//       const existingIndex = attendance.findIndex(
//         a => a.email === user.email && a.date === today
//       );

//       let statusMsg = "";

//       if (existingIndex === -1) {
//         // --- CHECK-IN LOGIC ---
//         const isLate = now.getHours() > 9 || (now.getHours() === 9 && now.getMinutes() > 30);
//         const newEntry = {
//           email: user.email,
//           employee_code: user.employee_code,
//           date: today,
//           inTime: time,
//           outTime: "-",
//           status: isLate ? "LATE" : "PRESENT"
//         };
//         attendance.push(newEntry);
//         statusMsg = `Check-IN Successful (${isLate ? "LATE" : "ON TIME"})`;
//         setLastAction('in');
//       } else {
//         // --- CHECK-OUT LOGIC ---
//         attendance[existingIndex].outTime = time;
//         statusMsg = "Check-OUT Successful. See you tomorrow!";
//         setLastAction('out');
//       }

//       localStorage.setItem("attendance", JSON.stringify(attendance));
//       setMessage({ text: statusMsg, type: "success" });
//       setIsScanning(false);

//       // Clear message after 5 seconds
//       setTimeout(() => setMessage({ text: '', type: '' }), 5000);
//     }, 800);
//   };

//   return (
//     <div className="min-h-screen bg-[#0F1013] text-[#E4E4E7] font-sans p-4 lg:p-10">
      
//       {/* HEADER */}
//       <header className="max-w-6xl mx-auto flex justify-between items-center mb-10 pb-6 border-b border-white/5">
//         <div>
//           <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
//             <ShieldCheck className="text-orange-500" /> 
//             Terminal <span className="text-orange-500">v2.4</span>
//           </h1>
//           <p className="text-[10px] text-gray-500 font-mono tracking-widest uppercase mt-1">
//             Secure Authentication Protocol Active
//           </p>
//         </div>
//         <div className="hidden md:block text-right">
//             <p className="text-[10px] text-gray-500 uppercase tracking-widest">System Status</p>
//             <p className="text-xs font-mono text-green-500 uppercase">● Online / Encrypted</p>
//         </div>
//       </header>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-6xl mx-auto">
        
//         {/* LEFT CARD: IDENTITY */}
//         <div className="bg-[#16171B] rounded-[2.5rem] p-8 lg:p-12 border border-white/5 shadow-2xl relative overflow-hidden">
//           <div className="absolute top-0 right-0 p-8 opacity-5">
//              <Scan size={120} />
//           </div>
          
//           <div className="relative z-10">
//             <p className="text-orange-500 font-mono text-[10px] tracking-[0.3em] uppercase mb-2">Identity Token</p>
//             <h2 className="text-3xl font-bold text-white mb-1">{user?.name || "Access Denied"}</h2>
//             <p className="text-gray-500 font-mono mb-8">{employeeId || "---"}</p>

//             <div className="bg-white p-6 rounded-[2rem] inline-block mb-8 shadow-[0_0_40px_rgba(255,255,255,0.05)]">
//               <img 
//                 src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${employeeId}&color=0f1013`} 
//                 alt="QR" 
//                 className="w-40 h-40"
//               />
//             </div>

//             <p className="text-gray-500 text-sm max-w-[280px] mx-auto lg:mx-0">
//               Align this code with the scanner aperture to authorize entry/exit.
//             </p>
//           </div>
//         </div>

//         {/* RIGHT CARD: SCANNER INTERFACE */}
//         <div className="bg-[#16171B] rounded-[2.5rem] p-8 lg:p-12 border border-white/5 shadow-2xl flex flex-col">
//           <div className="mb-8">
//             <h2 className="text-xl font-bold text-white">Scanner Viewfinder</h2>
//             <p className="text-gray-500 text-sm mt-1">Automatic verification active</p>
//           </div>

//           {/* ANIMATED SCANNER BOX */}
//           <div className="relative flex-1 min-h-[280px] bg-[#0F1013] rounded-[2rem] border border-white/5 overflow-hidden flex items-center justify-center mb-8">
//              {/* The Laser Scan Effect */}
//              <div className={`absolute inset-0 bg-gradient-to-b from-orange-500/0 via-orange-500/10 to-orange-500/0 h-20 w-full transition-all duration-[2000ms] ease-in-out ${isScanning ? 'animate-bounce' : 'hidden'}`} style={{ top: '10%' }} />
             
//              {isScanning ? (
//                 <div className="flex flex-col items-center animate-pulse">
//                     <Scan className="text-orange-500 mb-4" size={48} />
//                     <p className="text-orange-500 font-mono text-xs tracking-widest">VERIFYING...</p>
//                 </div>
//              ) : (
//                 <div className="flex flex-col items-center opacity-30">
//                     <Scan className="text-white mb-4" size={48} />
//                     <p className="text-white font-mono text-xs tracking-widest">AWAITING INPUT</p>
//                 </div>
//              )}
//           </div>

//           <div className="space-y-6">
//             <button 
//               onClick={handleScan}
//               disabled={isScanning || !employeeId}
//               className={`w-full py-5 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-3 ${
//                 isScanning 
//                 ? "bg-gray-800 text-gray-500" 
//                 : "bg-orange-500 hover:bg-orange-400 text-black active:scale-95 shadow-[0_10px_20px_rgba(249,115,22,0.2)]"
//               }`}
//             >
//               {isScanning ? "Processing..." : "Trigger Manual Scan"}
//             </button>

//             {/* STATUS MESSAGE UI */}
//             {message.text && (
//               <div className={`p-4 rounded-xl flex items-center gap-3 border animate-in fade-in slide-in-from-bottom-2 ${
//                 message.type === 'success' 
//                 ? "bg-green-500/10 border-green-500/20 text-green-400" 
//                 : "bg-red-500/10 border-red-500/20 text-red-400"
//               }`}>
//                 {lastAction === 'in' ? <CheckCircle2 size={20}/> : <LogOut size={20}/>}
//                 <span className="font-medium text-sm">{message.text}</span>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default QRScanner;

import React, { useEffect, useState } from 'react';
import { Scan, CheckCircle2, LogOut, ShieldCheck } from 'lucide-react';

const PRIMARY = "#E0A23A";

const QRScanner = () => {
  const [employeeId, setEmployeeId] = useState('');
  const [message, setMessage] = useState({ text: '', type: '' });
  const [user, setUser] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [lastAction, setLastAction] = useState(null);

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("user"));
    if (loggedUser) {
      setUser(loggedUser);
      setEmployeeId(loggedUser.employee_code);
    }
  }, []);

  const handleScan = () => {
    if (!user) {
      setMessage({ text: "❌ User not logged in", type: "error" });
      return;
    }

    setIsScanning(true);

    setTimeout(() => {
      const attendance = JSON.parse(localStorage.getItem("attendance")) || [];
      const today = new Date().toISOString().split("T")[0];
      const now = new Date();
      const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      const existingIndex = attendance.findIndex(
        a => a.email === user.email && a.date === today
      );

      let statusMsg = "";

      if (existingIndex === -1) {
        const isLate = now.getHours() > 9 || (now.getHours() === 9 && now.getMinutes() > 30);

        attendance.push({
          email: user.email,
          employee_code: user.employee_code,
          date: today,
          inTime: time,
          outTime: "-",
          status: isLate ? "LATE" : "PRESENT"
        });

        statusMsg = `Check-IN Successful (${isLate ? "LATE" : "ON TIME"})`;
        setLastAction('in');
      } else {
        attendance[existingIndex].outTime = time;
        statusMsg = "Check-OUT Successful. See you tomorrow!";
        setLastAction('out');
      }

      localStorage.setItem("attendance", JSON.stringify(attendance));
      setMessage({ text: statusMsg, type: "success" });
      setIsScanning(false);

      setTimeout(() => setMessage({ text: '', type: '' }), 5000);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#0F1013] text-[#E4E4E7] p-4 lg:p-10">

      {/* HEADER */}
      <header className="max-w-6xl mx-auto flex justify-between items-center mb-10 pb-6 border-b border-white/5">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <ShieldCheck style={{ color: PRIMARY }} />
            Terminal <span style={{ color: PRIMARY }}>v2.4</span>
          </h1>
          <p className="text-[10px] text-gray-500 font-mono uppercase mt-1">
            Secure Authentication Protocol Active
          </p>
        </div>

        <div className="hidden md:block text-right">
          <p className="text-[10px] text-gray-500 uppercase">System Status</p>
          <p className="text-xs font-mono text-green-500 uppercase">
            ● Online / Encrypted
          </p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-6xl mx-auto">

        {/* LEFT CARD */}
        <div className="bg-[#16171B] rounded-[2.5rem] p-8 lg:p-12 border border-white/5 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <Scan size={120} />
          </div>

          <div className="relative z-10">
            <p className="font-mono text-[10px] uppercase mb-2 tracking-[0.3em]" style={{ color: PRIMARY }}>
              Identity Token
            </p>

            <h2 className="text-3xl font-bold text-white mb-1">
              {user?.name || "Access Denied"}
            </h2>

            <p className="text-gray-500 font-mono mb-8">
              {employeeId || "---"}
            </p>

            <div className="bg-white p-6 rounded-[2rem] inline-block mb-8">
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${employeeId}&color=0f1013`}
                alt="QR"
                className="w-40 h-40"
              />
            </div>

            <p className="text-gray-500 text-sm max-w-[280px]">
              Align this code with the scanner to authorize entry/exit.
            </p>
          </div>
        </div>

        {/* RIGHT CARD */}
        <div className="bg-[#16171B] rounded-[2.5rem] p-8 lg:p-12 border border-white/5 shadow-2xl flex flex-col">

          <div className="mb-8">
            <h2 className="text-xl font-bold text-white">Scanner Viewfinder</h2>
            <p className="text-gray-500 text-sm">Automatic verification active</p>
          </div>

          {/* SCANNER BOX */}
          <div className="relative flex-1 min-h-[280px] bg-[#0F1013] rounded-[2rem] border border-white/5 flex items-center justify-center mb-8 overflow-hidden">

            {/* Laser */}
            <div
              className={`absolute inset-0 h-20 w-full transition-all duration-[2000ms] ${
                isScanning ? 'animate-bounce' : 'hidden'
              }`}
              style={{
                background: `linear-gradient(to bottom, transparent, rgba(224,162,58,0.2), transparent)`,
                top: '10%'
              }}
            />

            {isScanning ? (
              <div className="flex flex-col items-center animate-pulse">
                <Scan style={{ color: PRIMARY }} size={48} />
                <p className="font-mono text-xs tracking-widest" style={{ color: PRIMARY }}>
                  VERIFYING...
                </p>
              </div>
            ) : (
              <div className="flex flex-col items-center opacity-30">
                <Scan className="text-white mb-4" size={48} />
                <p className="text-white font-mono text-xs tracking-widest">
                  AWAITING INPUT
                </p>
              </div>
            )}
          </div>

          {/* BUTTON */}
          <button
            onClick={handleScan}
            disabled={isScanning || !employeeId}
            className="w-full py-5 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-3"
            style={{
              backgroundColor: isScanning ? "#1f1f1f" : PRIMARY,
              color: isScanning ? "#777" : "#000",
              boxShadow: isScanning ? "none" : "0 10px 20px rgba(224,162,58,0.2)"
            }}
          >
            {isScanning ? "Processing..." : "Trigger Manual Scan"}
          </button>

          {/* MESSAGE */}
          {message.text && (
            <div className={`mt-6 p-4 rounded-xl flex items-center gap-3 border ${
              message.type === 'success'
                ? "bg-green-500/10 border-green-500/20 text-green-400"
                : "bg-red-500/10 border-red-500/20 text-red-400"
            }`}>
              {lastAction === 'in' ? <CheckCircle2 size={20} /> : <LogOut size={20} />}
              <span className="text-sm">{message.text}</span>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default QRScanner;