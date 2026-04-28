import React, { useState, useEffect } from "react";
import { ShieldCheck, Loader2, Mail, Lock, User, Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ZenskarLogo from "../../assets/logo.png";

const PRIMARY = "#E0A23A";

const AuthScreen = () => {
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState("employee"); // 👈 NEW
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const generateEmpCode = () => `EMP-${Math.floor(1000 + Math.random() * 9000)}`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 1200));

    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (isLogin) {
      const existingUser = users.find(
        (u) => u.email === form.email && u.password === form.password
      );

      // ❌ Invalid login
      if (!existingUser) {
        alert("Invalid credentials ❌");
        setIsLoading(false);
        return;
      }

      // 🧠 Save session with role
      const sessionUser = {
        ...existingUser,
        role: existingUser.role || "employee",
      };

      localStorage.setItem("user", JSON.stringify(sessionUser));
      localStorage.setItem("token", "secure_" + Math.random().toString(36).substr(2));

      // 🚀 Redirect based on role
      if (sessionUser.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/admin/empdashboard");
      }

    } else {
      if (users.find((u) => u.email === form.email)) {
        alert("Email already registered ❌");
        setIsLoading(false);
        return;
      }

      const newUser = {
        ...form,
        employee_code: generateEmpCode(),
        role: role, // 👈 SAVE ROLE
        createdAt: new Date().toISOString(),
      };

      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));

      alert(`Account Created 🚀 Role: ${role.toUpperCase()}`);

      setIsLogin(true);
    }

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center text-white p-4">

      {/* LOGO */}
      <div className="mb-10 text-center">
        <img src={ZenskarLogo} alt="Logo" className="h-10 mx-auto mb-3" />
        <p className="text-[10px] text-gray-500 uppercase tracking-[0.3em]">
          Attendance System
        </p>
      </div>

      {/* CARD */}
      <div className="w-full max-w-md bg-[#0f0f0f]/80 p-8 rounded-[2rem] border border-white/10">

        {/* ROLE SWITCH (NEW 🔥) */}
        {!isLogin && (
          <div className="flex gap-2 mb-6">
            <button
              type="button"
              onClick={() => setRole("employee")}
              className={`flex-1 py-2 rounded-xl text-sm ${
                role === "employee"
                  ? "bg-yellow-500 text-black"
                  : "bg-white/5 text-gray-400"
              }`}
            >
              Employee
            </button>

            <button
              type="button"
              onClick={() => setRole("admin")}
              className={`flex-1 py-2 rounded-xl text-sm ${
                role === "admin"
                  ? "bg-red-500 text-black"
                  : "bg-white/5 text-gray-400"
              }`}
            >
              Admin
            </button>
          </div>
        )}

        <h2 className="text-2xl font-bold mb-6">
          {isLogin ? "Login" : "Create Account"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          {!isLogin && (
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                onChange={handleChange}
                className="w-full bg-white/5 px-12 py-3 rounded-xl"
              />
            </div>
          )}

          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={handleChange}
              className="w-full bg-white/5 px-12 py-3 rounded-xl"
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              onChange={handleChange}
              className="w-full bg-white/5 px-12 py-3 rounded-xl"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <button
            disabled={isLoading}
            className="w-full py-3 rounded-xl bg-yellow-500 text-black font-bold"
          >
            {isLoading ? "Loading..." : isLogin ? "Login" : "Register"}
          </button>
        </form>

        {/* SWITCH */}
        <p className="text-center mt-6 text-sm text-gray-400">
          {isLogin ? "New user?" : "Already have account?"}{" "}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-yellow-500 underline"
          >
            {isLogin ? "Register" : "Login"}
          </button>
        </p>
      </div>
    </div>
  );
};

export default AuthScreen;