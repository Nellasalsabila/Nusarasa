"use client";

import { useRouter } from "next/navigation";

export default function PaymentPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-3xl mx-auto bg-white rounded-[35px] p-8 shadow-sm">

        <h1 className="text-4xl font-black text-[#541A1A]">
          Pembayaran
        </h1>

        <p className="text-gray-500 mt-2">
          Pilih metode pembayaran
        </p>

        <div className="grid gap-4 mt-8">

          <button
            onClick={() => router.push("/customer/payment/1")}
            className="p-5 rounded-2xl border text-left hover:bg-[#f8f4ed]"
          >
            Transfer Bank
          </button>

          <button
            onClick={() => router.push("/customer/payment/1")}
            className="p-5 rounded-2xl border text-left hover:bg-[#f8f4ed]"
          >
            E-Wallet
          </button>

          <button
            onClick={() => router.push("/customer/payment/1")}
            className="p-5 rounded-2xl border text-left hover:bg-[#f8f4ed]"
          >
            QRIS
          </button>

        </div>

      </div>
    </main>
  );
}