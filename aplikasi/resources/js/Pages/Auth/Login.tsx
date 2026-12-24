import React from "react";
import { Head, useForm } from "@inertiajs/react";
import { Boxes, Lock, User, AlertCircle } from "lucide-react";

export default function LoginPage() {
  const { data, setData, post, processing, errors } = useForm({
    login: "",
    password: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    post("/login");
  };

  return (
    <>
      <Head title="Masuk" />
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-xl bg-blue-600 text-white flex items-center justify-center">
              <Boxes className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">SIMINV SMPN 2 Katapang</h1>
              <p className="text-sm text-slate-500">Sistem Inventaris & Peminjaman Barang</p>
            </div>
          </div>

          {errors.login && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errors.login}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Username atau Email
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={data.login}
                  onChange={(e) => setData("login", e.target.value)}
                  placeholder="Contoh: admin atau guru1"
                  className="w-full pl-9 pr-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={data.password}
                  onChange={(e) => setData("password", e.target.value)}
                  placeholder="Masukkan password"
                  className="w-full pl-9 pr-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={processing}
              className="w-full py-2.5 px-4 bg-[#1A3673] hover:bg-[#152C5E] disabled:opacity-60 text-white font-semibold rounded-lg text-sm transition-colors"
            >
              {processing ? "Memproses..." : "Masuk ke Sistem"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
