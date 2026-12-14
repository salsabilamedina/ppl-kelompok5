"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Lock, User, Eye, EyeOff, ShieldCheck, ArrowRight, AlertCircle } from "lucide-react";

async function requestAdminLogin(username: string, password: string): Promise<void> {
  const res = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || "Gagal masuk");
  }
}

function getLoginErrorMessage(err: unknown): string {
  if (err instanceof Error) {
    return err.message;
  }
  return "Terjadi kesalahan saat login";
}

function LoginBrandHeader() {
  return (
    <div className="text-center mb-8">
      <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-white shadow-xl mb-4">
        <Image
          src="/logo.png"
          alt="AS.TOUR TRAVEL Logo"
          width={160}
          height={62}
          className="object-contain"
          priority
        />
      </div>
      <h1 className="text-xl font-black text-white tracking-tight">
        Admin Portal
      </h1>
      <p className="text-xs text-slate-400 mt-1.5">
        Sistem Manajemen Konten &amp; Katalog Layanan Perjalanan
      </p>
    </div>
  );
}

function LoginErrorAlert({ message }: { message: string }) {
  if (!message) return null;

  return (
    <div className="mb-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center gap-3 text-rose-300 text-xs">
      <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
      <span>{message}</span>
    </div>
  );
}

interface PasswordFieldProps {
  password: string;
  showPassword: boolean;
  onPasswordChange: (value: string) => void;
  onTogglePassword: () => void;
}

function PasswordField({
  password,
  showPassword,
  onPasswordChange,
  onTogglePassword,
}: PasswordFieldProps) {
  return (
    <div>
      <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
        Password
      </label>
      <div className="relative">
        <Lock className="w-4 h-4 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          type={showPassword ? "text" : "password"}
          required
          value={password}
          onChange={(event) => onPasswordChange(event.target.value)}
          placeholder="Masukkan password admin"
          className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-11 pr-11 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
        />
        <button
          type="button"
          onClick={onTogglePassword}
          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
        >
          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
}

interface LoginFormProps {
  username: string;
  password: string;
  showPassword: boolean;
  loading: boolean;
  onUsernameChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onTogglePassword: () => void;
  onSubmit: (event: React.FormEvent) => void;
}

function LoginForm({
  username,
  password,
  showPassword,
  loading,
  onUsernameChange,
  onPasswordChange,
  onTogglePassword,
  onSubmit,
}: LoginFormProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div>
        <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
          Username
        </label>
        <div className="relative">
          <User className="w-4 h-4 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            required
            value={username}
            onChange={(event) => onUsernameChange(event.target.value)}
            placeholder="Masukkan username admin"
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-11 pr-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
          />
        </div>
      </div>

      <PasswordField
        password={password}
        showPassword={showPassword}
        onPasswordChange={onPasswordChange}
        onTogglePassword={onTogglePassword}
      />

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30 transition-all disabled:opacity-50"
      >
        {loading ? (
          <span>Memvalidasi kredensial...</span>
        ) : (
          <>
            <span>Masuk ke Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>
    </form>
  );
}

function LoginSecurityNote() {
  return (
    <div className="mt-8 pt-6 border-t border-slate-800 text-center">
      <div className="flex items-center justify-center gap-1.5 text-xs text-slate-400">
        <ShieldCheck className="w-4 h-4 text-emerald-400" />
        <span>Sesi Terenkripsi &amp; Terisolasi</span>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMsg("");
    setLoading(true);

    try {
      await requestAdminLogin(username, password);
      router.push("/admin/dashboard");
      router.refresh();
    } catch (err: unknown) {
      setErrorMsg(getLoginErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center px-4 relative overflow-hidden selection:bg-amber-400 selection:text-slate-900">
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 sm:p-10 shadow-2xl relative z-10">
        <LoginBrandHeader />
        <LoginErrorAlert message={errorMsg} />
        <LoginForm
          username={username}
          password={password}
          showPassword={showPassword}
          loading={loading}
          onUsernameChange={setUsername}
          onPasswordChange={setPassword}
          onTogglePassword={() => setShowPassword(!showPassword)}
          onSubmit={handleLogin}
        />
        <LoginSecurityNote />
      </div>
    </div>
  );
}
