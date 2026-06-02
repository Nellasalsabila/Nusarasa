"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  const [scroll, setScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScroll(window.scrollY > 20);

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="bg-[#F4E6D7] min-h-screen text-[#3E2228]">
      {/* NAVBAR */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scroll
            ? "bg-[#F8EEE4]/80 backdrop-blur-xl shadow-md border-b border-[#810B38]/10"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto h-20 px-6 lg:px-8 flex items-center justify-between">
          <h1 className="text-3xl font-bold tracking-wide text-[#810B38]">
            Nusarasa
          </h1>

         
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="px-6 py-2 rounded-full font-semibold bg-[#810B38] text-white shadow-md hover:bg-[#690a2e] hover:scale-105 transition-all duration-300"
            >
              Login
            </Link>

            <Link
              href="/signup"
              className="px-5 py-1.5 rounded-full font-semibold text-[#810B38] border border-[#810B38]/30 hover:bg-[#810B38]/30 transition"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      
      <section className="relative min-h-screen flex items-center pt-24 overflow-hidden">
        
        <div className="absolute -top-32 -left-20 w-[500px] h-[500px] bg-[#F7D7C7] rounded-full blur-[140px] opacity-40" />

        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-center">
        
          <div className="lg:max-w-2xl">
            <span className="uppercase tracking-[5px] text-sm font-semibold text-[#810B38]">
              Indonesian Food
            </span>

            <h1 className="mt-6 text-5xl md:text-6xl xl:text-7xl font-black leading-tight">
              Makanan <span className="text-[#810B38]">Nusantara</span>
            </h1>

            <p className="mt-8 text-lg lg:text-xl leading-9 text-[#6B5B5B]">
              Temukan berbagai makanan khas Indonesia dengan cita rasa autentik
              yang kaya rempah, menghadirkan pengalaman kuliner yang hangat dan
              berkesan.
            </p>
          </div>

          <div className="relative flex justify-center items-center min-h-[520px]">
            <div className="absolute w-[380px] sm:w-[450px] h-[450px] bg-gradient-to-b from-[#FFF4EE] to-[#F6D6C7] rounded-[60px] rotate-6 shadow-2xl" />

            <div className="absolute w-[380px] sm:w-[450px] h-[450px] bg-white/70 backdrop-blur-xl rounded-[60px] -rotate-6 shadow-xl" />

            <div className="absolute top-12 left-8 bg-white rounded-2xl px-5 py-3 shadow-lg z-20">
              <p className="font-bold text-[#810B38]">Best Taste</p>
            </div>

            <img
              src="/foods.png"
              alt="foods"
              className="relative z-10 w-[300px] sm:w-[400px] md:w-[470px] object-contain animate-floating hover:scale-105 transition cursor-pointer"
            />
          </div>
        </div>
      </section>

   <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-12 items-center">
        
        <div className="flex justify-center lg:justify-start">
          <div className="relative w-[420px] aspect-square">
            <div className="w-full h-full rounded-full overflow-hidden border-4 border-[#810B38]/20 shadow-lg">
              <img
                src="/foods2.png"
                alt="foods"
                className="w-full h-full object-cover"
              />
            </div>

            <img
              src="/foods.png"
              alt="food"
              className="absolute -top-6 -left-6 w-24 h-24 rounded-full border-2 border-white shadow-md object-cover"
            />

            <img
              src="/foods2.png"
              alt="food"
              className="absolute -bottom-6 -right-6 w-28 h-28 rounded-full border-2 border-white shadow-md object-cover"
            />
          </div>
        </div>

        <div className="text-center lg:text-left">
          <h2 className="mt-4 text-4xl md:text-5xl font-black leading-tight">
            Cita Rasa <span className="text-[#810B38]">Nusantara</span> di Nusarasa
          </h2>

          <p className="mt-6 text-lg text-[#6B5B5B] leading-8 max-w-xl">
            Makanan Nusantara adalah berbagai jenis kuliner khas Indonesia yang
            berasal dari beragam daerah dengan cita rasa unik dan kaya akan
            rempah-rempah. Setiap hidangan mencerminkan budaya, tradisi, serta
            kekayaan alam Indonesia yang diwariskan secara turun-temurun.
          </p>
        </div>
      </div>

      {/* foter */}
      <footer className="bg-[#541A1A] text-gray-300 pt-16 pb-6 border-t border-white/10 ">
        <div className="max-w-7xl mx-auto px-6 grid gap-10 cursor-pointer">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div>
              <h2 className="text-white text-2xl font-bold mb-3">Nusarasa</h2>
              <p className="text-sm text-gray-400 leading-relaxed">
                Website kuliner khas Indonesia dengan cita rasa nusantara yang
                autentik dan modern.
              </p>
            </div>

            <div>
              <h3 className="text-white mb-4 font-semibold">Company</h3>
              <div className="flex flex-col gap-2 text-sm text-gray-400">
                <span>About Us</span>
                <span>Contact</span>
                <span>Careers</span>
                <span>Privacy Policy</span>
              </div>
            </div>

            <div>
              <h3 className="text-white mb-4 font-semibold">Contact</h3>
              <div className="flex flex-col gap-2 text-sm text-gray-400">
                <span>Jl. Malang, Indonesia</span>
                <span>hello@nusarasa.id</span>
                <span>+62 812-3456-7890</span>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-4 text-sm text-gray-500 flex justify-between flex-wrap gap-2">
            <p>© 2026 Nusarasa.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
