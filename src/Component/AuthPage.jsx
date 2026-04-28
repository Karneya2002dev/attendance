import React, { useState, useEffect } from "react";
import { ShieldCheck, Loader2, Mail, Lock, User, Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ZenskarLogo from "../assets/logo.png";

const PRIMARY = "#E0A23A";

const AuthScreen = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [strength, setStrength] = useState(0);

  useEffect(() => {
    if (!isLogin) {
      const pass = form.password;
      let s = 0;
      if (pass.length > 6) s++;
      if (/[A-Z]/.test(pass)) s++;
      if (/[0-9]/.test(pass)) s++;
      setStrength(s);
    }
  }, [form.password, isLogin]);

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

      if (!existingUser) {
        alert("Invalid credentials ❌");
        setIsLoading(false);
        return;
      }

      localStorage.setItem("user", JSON.stringify(existingUser));
      localStorage.setItem("token", "secure_session_" + Math.random().toString(36).substr(2));
      navigate("/empdashboard");
    } else {
      if (users.find((u) => u.email === form.email)) {
        alert("Email already registered ❌");
        setIsLoading(false);
        return;
      }

      const newUser = {
        ...form,
        employee_code: generateEmpCode(),
        createdAt: new Date().toISOString(),
      };

      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));
      alert(`Welcome aboard! 🚀 Your ID: ${newUser.employee_code}`);
      setIsLogin(true);
    }

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center text-white p-4 relative overflow-hidden">

      {/* 🔥 Premium Glow */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] blur-[120px] rounded-full"
        style={{ background: "rgba(224,162,58,0.08)" }}
      />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] blur-[120px] rounded-full"
        style={{ background: "rgba(224,162,58,0.08)" }}
      />

      {/* LOGO */}
      <div className="mb-10 text-center z-10">
        <div className="bg-white/5 p-4 rounded-2xl border border-white/10 mb-4 inline-block">
          <img src={ZenskarLogo} alt="Logo" className="h-8" />
        </div>
        <p className="text-[10px] text-gray-500 uppercase tracking-[0.3em] font-bold">
          Attendance Command v2.0
        </p>
      </div>

      {/* CARD */}
      <div className="w-full max-w-md bg-[#0f0f0f]/80 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/10 shadow-2xl z-10">

        <div className="mb-8">
          <h2 className="text-3xl font-bold">
            {isLogin ? (
              <>
                Welcome <span style={{ color: PRIMARY }}>Back</span>
              </>
            ) : (
              <>
                Initialize <span style={{ color: PRIMARY }}>Account</span>
              </>
            )}
          </h2>
          <p className="text-gray-400 text-sm mt-2">
            {isLogin
              ? "Enter your credentials to access the terminal."
              : "Create your employee profile below."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          {!isLogin && (
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input
                type="text"
                name="name"
                required
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange}
                className="w-full bg-white/5 border border-white/5 px-12 py-4 rounded-2xl focus:outline-none transition-all"
                style={{ focusBorderColor: PRIMARY }}
              />
            </div>
          )}

          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input
              type="email"
              name="email"
              required
              placeholder="Corporate Email"
              value={form.email}
              onChange={handleChange}
              className="w-full bg-white/5 border border-white/5 px-12 py-4 rounded-2xl focus:outline-none transition-all focus:border-[color:var(--gold)]"
              style={{ "--gold": PRIMARY }}
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              required
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className="w-full bg-white/5 border border-white/5 px-12 py-4 rounded-2xl focus:outline-none transition-all focus:border-[color:var(--gold)]"
              style={{ "--gold": PRIMARY }}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {/* Strength Meter */}
          {!isLogin && form.password && (
            <div className="flex gap-1 px-1">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-1 flex-1 rounded-full transition-all duration-500"
                  style={{
                    background:
                      strength >= i ? PRIMARY : "rgba(255,255,255,0.1)",
                  }}
                />
              ))}
            </div>
          )}

          {/* BUTTON */}
          <button
            disabled={isLoading}
            className="w-full py-4 rounded-2xl flex items-center justify-center gap-3 font-semibold transition-all active:scale-[0.98]"
            style={{
              backgroundColor: PRIMARY,
              color: "#000",
            }}
          >
            {isLoading ? (
              <Loader2 className="animate-spin" size={20} />
            ) : (
              <>
                <ShieldCheck size={20} />
                {isLogin ? "Authenticate" : "Register Access"}
              </>
            )}
          </button>
        </form>

        {/* TOGGLE */}
        <div className="mt-8 text-center">
          <button
            onClick={() => {
              setIsLogin(!isLogin);
              setForm({ name: "", email: "", password: "" });
            }}
            className="text-sm text-gray-400 hover:text-white transition"
          >
            {isLogin ? "New here? " : "Already registered? "}
            <span style={{ color: PRIMARY }} className="font-medium underline underline-offset-4">
              {isLogin ? "Create an account" : "Sign in"}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthScreen;