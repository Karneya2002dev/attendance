// import React, { useState } from "react";
// import { ShieldCheck } from "lucide-react";
// import { useNavigate } from "react-router-dom";
// import API from "../api";
// import ZenskarLogo from "../assets/logo.png";

// const AuthScreen = () => {
//   const user = JSON.parse(localStorage.getItem("user"));
//   const navigate = useNavigate();

//   const [isLogin, setIsLogin] = useState(true);

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: "",
//   });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       if (isLogin) {
//         // 🔐 LOGIN
//         const res = await API.post("/login", {
//           email: form.email,
//           password: form.password,
//         });

//         localStorage.setItem("token", res.data.token);
//         localStorage.setItem("user", JSON.stringify(res.data.user));

//         navigate("/empdashboard");
//       } else {
//         // 📝 REGISTER
//         const res = await API.post("/register", form);

//         alert("Registered ✅ Employee Code: " + res.data.employee_code);

//         setIsLogin(true); // switch to login after register
//       }
//     } catch (err) {
//       alert(err?.response?.data?.message || "Something went wrong ❌");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-black flex flex-col items-center justify-center text-white p-4">

//       {/* Logo */}
//       <div className="mb-10 text-center">
//         <img src={ZenskarLogo} alt="Logo" className="h-10 mx-auto mb-2" />
//         <p className="text-xs text-gray-400 uppercase tracking-widest">
//           Attendance Command
//         </p>
//       </div>

//       {/* Card */}
//       <div className="w-full max-w-md bg-[#121212] p-8 rounded-3xl shadow-xl">

//         <h2 className="text-2xl font-semibold mb-6">
//           {isLogin ? "Login" : "Register"}
//         </h2>

//         <form onSubmit={handleSubmit} className="space-y-4">

//           {/* Name only for register */}
//           {!isLogin && (
//             <input
//               type="text"
//               name="name"
//               placeholder="Full Name"
//               onChange={handleChange}
//               className="w-full bg-[#1e1e1e] px-4 py-3 rounded-lg"
//             />
//           )}

//           <input
//             type="email"
//             name="email"
//             placeholder="Email"
//             onChange={handleChange}
//             className="w-full bg-[#1e1e1e] px-4 py-3 rounded-lg"
//           />

//           <input
//             type="password"
//             name="password"
//             placeholder="Password"
//             onChange={handleChange}
//             className="w-full bg-[#1e1e1e] px-4 py-3 rounded-lg"
//           />

//           <button className="w-full bg-orange-500 py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-orange-400">
//             <ShieldCheck size={18} />
//             {isLogin ? "Sign In" : "Create Account"}
//           </button>
//         </form>

//         {/* Toggle */}
//         <p className="mt-6 text-center text-sm text-gray-400">
//           {isLogin ? "Don't have an account?" : "Already have an account?"}
//           <span
//             onClick={() => setIsLogin(!isLogin)}
//             className="text-orange-500 ml-2 cursor-pointer"
//           >
//             {isLogin ? "Register" : "Login"}
//           </span>
//         </p>

//       </div>
//     </div>
//   );
// };

// export default AuthScreen;



import React, { useState } from "react";
import { ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ZenskarLogo from "../assets/logo.png";

const AuthScreen = () => {
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🔑 Generate Employee Code
  const generateEmpCode = () => {
    return "EMP-" + Math.floor(1000 + Math.random() * 9000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (isLogin) {
      // 🔐 LOGIN
      const existingUser = users.find(
        (u) =>
          u.email === form.email && u.password === form.password
      );

      if (!existingUser) {
        alert("Invalid credentials ❌");
        return;
      }

      // Save session
      localStorage.setItem("user", JSON.stringify(existingUser));
      localStorage.setItem("token", "dummy-token-123");

      navigate("/empdashboard");
    } else {
      // 📝 REGISTER

      // Check if user exists
      const userExists = users.find((u) => u.email === form.email);

      if (userExists) {
        alert("User already exists ❌");
        return;
      }

      const newUser = {
        name: form.name,
        email: form.email,
        password: form.password,
        employee_code: generateEmpCode(),
        createdAt: new Date().toISOString(),
      };

      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));

      alert("Registered ✅ Employee Code: " + newUser.employee_code);

      setIsLogin(true);
      setForm({ name: "", email: "", password: "" });
    }
  };

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center text-white p-4">
      
      {/* Logo */}
      <div className="mb-10 text-center">
        <img src={ZenskarLogo} alt="Logo" className="h-10 mx-auto mb-2" />
        <p className="text-xs text-gray-400 uppercase tracking-widest">
          Attendance Command
        </p>
      </div>

      {/* Card */}
      <div className="w-full max-w-md bg-[#121212] p-8 rounded-3xl shadow-xl">

        <h2 className="text-2xl font-semibold mb-6">
          {isLogin ? "Login" : "Register"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          {!isLogin && (
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              className="w-full bg-[#1e1e1e] px-4 py-3 rounded-lg"
            />
          )}

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full bg-[#1e1e1e] px-4 py-3 rounded-lg"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="w-full bg-[#1e1e1e] px-4 py-3 rounded-lg"
          />

          <button className="w-full bg-orange-500 py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-orange-400">
            <ShieldCheck size={18} />
            {isLogin ? "Sign In" : "Create Account"}
          </button>
        </form>

        {/* Toggle */}
        <p className="mt-6 text-center text-sm text-gray-400">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <span
            onClick={() => setIsLogin(!isLogin)}
            className="text-orange-500 ml-2 cursor-pointer"
          >
            {isLogin ? "Register" : "Login"}
          </span>
        </p>

      </div>
    </div>
  );
};

export default AuthScreen;