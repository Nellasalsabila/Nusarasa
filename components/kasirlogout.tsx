"use client";

import { LogOut, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { logout } from "@/actions/logout";

export default function KasirLogout() {
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.push("/login");
  };

  return (
    <div className="bg-white w-[450px] rounded-[35px] p-8 shadow-xl relative">

      <button
        onClick={() => router.back()}
        className="absolute top-5 right-5"
      >
        <X />
      </button>

      <div className="flex justify-center">
        <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center">
          <LogOut
            size={40}
            className="text-red-600"
          />
        </div>
      </div>

      <h2 className="text-3xl font-bold text-center mt-6 text-[#541A1A]">
        Logout Kasir
      </h2>

      <p className="text-center text-gray-500 mt-3">
        Apakah kamu yakin ingin keluar dari akun kasir?
      </p>

      <div className="flex gap-4 mt-8">
        <button
          onClick={() => router.back()}
          className="flex-1 py-3 rounded-2xl border cursor-pointer"
        >
          Batal
        </button>

        <button
          onClick={handleLogout}
          className="flex-1 py-3 rounded-2xl bg-[#541A1A] text-white cursor-pointer"
        >
          Logout
        </button>
      </div>
    </div>
  );
}