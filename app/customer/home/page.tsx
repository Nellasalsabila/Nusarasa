"use client";

import Link from "next/link";

export default function CustomerHome() {
  return (
    <main className="min-h-screen p-8">
      <div className="relative rounded-[35px] h-[260px] overflow-hidden shadow-lg">
        <img
          src="/homeadmin.jpg"
          alt="dashboard"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#541A1A]/90 via-[#541A1A]/60 to-transparent" />
        <div className="absolute inset-0 flex items-center px-12">
          <div>
            <h1 className="text-white text-5xl font-black">Selamat Datang</h1>
            <p className="text-white/80 mt-4 text-lg max-w-xl">
              Temukan menu favorit dan nikmati makanan terbaik hari ini.
            </p>
            <Link
              href="/customer/menu"
              className="inline-block mt-6 bg-white text-[#541A1A] px-6 py-3 rounded-2xl font-semibold"
            >
              Pesan Sekarang
            </Link>
          </div>
        </div>
      </div>
      <section className="mt-8 bg-white rounded-3xl p-8 shadow-sm">
        <h2 className="text-2xl font-bold text-[#541A1A] mb-4">
          Selamat Menikmati
        </h2>
        <p className="text-gray-600 leading-relaxed">
          Jelajahi berbagai menu makanan dan minuman favoritmu. Pilih menu yang
          kamu suka, lakukan pemesanan, lalu nikmati hidangan terbaik dari
          restoran kami.
        </p>
      </section>

      
    </main>
  );
}