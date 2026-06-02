"use client";

import { LogOut, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { logout } from "@/actions/logout";

export default function AdminLogoutCard() {
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.push("/login");
  };
  return (
    <div className="relative w-full max-w-md rounded-3xl p-8 backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl">
      <button
        onClick={() => router.back()}
        className="absolute top-4 right-4 p-2 rounded-full hover:bg-black/10 transition cursor-pointer"
      >
        <X className="w-4 h-4 text-white" />  
      </button>

      <div className="flex items-center gap-3 mb-4">
        <div className="bg-red-500/20 p-3 rounded-xl">
          <LogOut className="w-6 h-6 text-red-900" />
        </div>

        <h1 className="text-3xl font-bold text-[#541A1A]">Logout Admin</h1>
      </div>

      <p className="text-[#541A1A] mb-8">
        Apakah Anda yakin ingin keluar dari akun admin?
      </p>

      <button
        onClick={handleLogout}
        className="w-full rounded-xl py-4 font-semibold text-white bg-[#541A1A] cursor-pointer"
      >
        Logout Sekarang
      </button>
    </div>
  );
}
