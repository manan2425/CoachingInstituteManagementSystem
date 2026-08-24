"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { 
  Sparkles, 
  ShieldCheck, 
  ArrowRight, 
  Lock, 
  Mail, 
  CheckCircle2,
  AlertCircle,
  GraduationCap,
  Users,
  ShieldAlert
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export default function LoginPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("admin"); // 'admin' | 'student' | 'parent'
  const [email, setEmail] = useState("admin@eduleap.edu");
  const [password, setPassword] = useState("admin123");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleTabChange = (role) => {
    setActiveTab(role);
    setError("");
    if (role === "admin") {
      setEmail("admin@eduleap.edu");
      setPassword("admin123");
    } else if (role === "student") {
      setEmail("rahul@student.com");
      setPassword("Password123!");
    } else if (role === "parent") {
      setEmail("suresh@parent.com");
      setPassword("Password123!");
    }
  };

  const handleLogin = async (e, customEmail, customPassword) => {
    if (e) e.preventDefault();
    setLoading(true);
    setError("");

    const targetEmail = customEmail || email;
    const targetPassword = customPassword || password;

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: targetEmail, password: targetPassword }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "Invalid email or password");
      }

      setSuccess(true);
      const user = data.data.user;
      localStorage.setItem("user", JSON.stringify(user));
      if (data.data.token) localStorage.setItem("token", data.data.token);

      setTimeout(() => {
        if (user.role === "STUDENT") {
          router.push("/student/dashboard");
        } else if (user.role === "PARENT") {
          router.push("/parent/dashboard");
        } else {
          router.push("/");
        }
        router.refresh();
      }, 800);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-center items-center p-4 relative overflow-hidden">
      {/* Background Decorative Gradient Blobs */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#2563EB]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-[#7C3AED]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md bg-white rounded-3xl border border-[#E2E8F0] shadow-xl p-8 space-y-6 relative z-10">
        {/* Brand Logo & Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#2563EB] to-[#7C3AED] text-white font-extrabold text-2xl shadow-lg shadow-[#2563EB]/25 mb-2">
            E
          </div>
          <div className="flex items-center justify-center gap-2">
            <h1 className="text-2xl font-black text-[#0F172A] tracking-tight">EduLeap</h1>
            <Badge variant="ai" className="uppercase text-[10px] tracking-wider">AI SaaS</Badge>
          </div>
          <p className="text-xs text-[#64748B] font-medium">
            Coaching Management • {activeTab === "admin" ? "Admin Portal" : activeTab === "student" ? "Student Desk" : "Parent Desk"}
          </p>
        </div>

        {/* Role Selection Tabs */}
        <div className="p-1 bg-[#F8FAFC] rounded-2xl border border-[#E2E8F0] grid grid-cols-3 gap-1">
          <button
            type="button"
            onClick={() => handleTabChange("admin")}
            className={`py-2 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1 ${
              activeTab === "admin"
                ? "bg-white text-[#2563EB] shadow-xs border border-[#E2E8F0]"
                : "text-[#64748B] hover:text-[#0F172A]"
            }`}
          >
            <ShieldCheck size={14} />
            <span>Admin</span>
          </button>

          <button
            type="button"
            onClick={() => handleTabChange("student")}
            className={`py-2 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1 ${
              activeTab === "student"
                ? "bg-white text-[#2563EB] shadow-xs border border-[#E2E8F0]"
                : "text-[#64748B] hover:text-[#0F172A]"
            }`}
          >
            <GraduationCap size={14} />
            <span>Student</span>
          </button>

          <button
            type="button"
            onClick={() => handleTabChange("parent")}
            className={`py-2 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1 ${
              activeTab === "parent"
                ? "bg-white text-[#4F46E5] shadow-xs border border-[#E2E8F0]"
                : "text-[#64748B] hover:text-[#0F172A]"
            }`}
          >
            <Users size={14} />
            <span>Parent</span>
          </button>
        </div>

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-600 font-semibold flex items-center gap-2">
            <AlertCircle size={16} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-700 font-semibold flex items-center gap-2">
            <CheckCircle2 size={16} className="shrink-0" />
            <span>Login successful! Loading dashboard...</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#0F172A]">
              {activeTab === "admin" ? "Official Admin Email" : activeTab === "student" ? "Student Email Address" : "Parent Registered Email"}
            </label>
            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B]" />
              <Input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={activeTab === "admin" ? "admin@eduleap.edu" : activeTab === "student" ? "rahul@student.com" : "suresh@parent.com"}
                className="pl-10 font-bold bg-[#F8FAFC]"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#0F172A]">Password</label>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B]" />
              <Input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="pl-10 font-bold bg-[#F8FAFC]"
              />
            </div>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full h-11 text-sm font-bold bg-gradient-to-r from-[#2563EB] to-[#4F46E5] hover:opacity-95 shadow-md shadow-[#2563EB]/25 gap-2 mt-2"
          >
            {loading ? (
              <span>Authenticating...</span>
            ) : (
              <>
                <span>Sign in to {activeTab === "admin" ? "Admin Console" : activeTab === "student" ? "Student Portal" : "Parent Portal"}</span>
                <ArrowRight size={16} />
              </>
            )}
          </Button>
        </form>

        {/* 1-Click Quick Demo Logins Bar */}
        <div className="p-3.5 bg-[#F8FAFC] rounded-2xl border border-[#E2E8F0] space-y-2 text-center">
          <span className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider block">
            1-Click Demo Accounts
          </span>
          
          <div className="grid grid-cols-3 gap-1.5 pt-1">
            <button
              type="button"
              onClick={(e) => {
                handleTabChange("admin");
                handleLogin(e, "admin@eduleap.edu", "admin123");
              }}
              className="p-1.5 bg-white rounded-xl border border-[#E2E8F0] text-[11px] font-bold text-[#2563EB] hover:bg-[#2563EB]/5 transition-colors"
            >
              🛡️ Admin
            </button>

            <button
              type="button"
              onClick={(e) => {
                handleTabChange("student");
                handleLogin(e, "rahul@student.com", "Password123!");
              }}
              className="p-1.5 bg-white rounded-xl border border-[#E2E8F0] text-[11px] font-bold text-[#7C3AED] hover:bg-[#7C3AED]/5 transition-colors"
            >
              🎓 Student
            </button>

            <button
              type="button"
              onClick={(e) => {
                handleTabChange("parent");
                handleLogin(e, "suresh@parent.com", "Password123!");
              }}
              className="p-1.5 bg-white rounded-xl border border-[#E2E8F0] text-[11px] font-bold text-[#4F46E5] hover:bg-[#4F46E5]/5 transition-colors"
            >
              👨‍👩‍👦 Parent
            </button>
          </div>
        </div>

        <div className="pt-2 text-center">
          <span className="text-[11px] text-[#64748B] flex items-center justify-center gap-1">
            <ShieldCheck size={13} className="text-[#10B981]" />
            Enterprise 256-bit Secure Tenant Isolation
          </span>
        </div>
      </div>
    </div>
  );
}
