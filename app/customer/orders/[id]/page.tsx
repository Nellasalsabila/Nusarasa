"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { createOrder } from "@/lib/order";

export default function OrderPage() {
  const params = useParams();
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);

  async function handleOrder() {
    try {
      await createOrder({
        userId: 11, 
        menuId: Number(params.id),
        quantity,
      });
      toast.success("Pesanan berhasil dibuat");
      router.push("/customer/menu");
    } catch (err: any) {
      toast.error(err.message || "Gagal membuat pesanan");
      console.error(err);
    }
  }

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-3xl mx-auto bg-white rounded-[35px] p-8 shadow-sm">
        <h1 className="text-4xl font-black text-[#541A1A]">Buat Pesanan</h1>

        <p className="mt-2 text-gray-500">Menu ID: {params.id}</p>

        <div className="mt-8">
          <label className="font-medium">Jumlah Pesanan</label>

          <div className="flex items-center gap-4 mt-4">
            <button
              onClick={() => setQuantity((prev) => (prev > 1 ? prev - 1 : 1))}
              className="w-12 h-12 bg-[#f8f4ed] rounded-xl"
            >
              -
            </button>

            <span className="text-2xl font-bold">{quantity}</span>

            <button
              onClick={() => setQuantity((prev) => prev + 1)}
              className="w-12 h-12 bg-[#f8f4ed] rounded-xl"
            >
              +
            </button>
          </div>
        </div>

        <button
          onClick={handleOrder}
          className="w-full mt-8 bg-[#541A1A] text-white py-4 rounded-2xl"
        >
          Buat Pesanan
        </button>
      </div>
    </main>
  );
}
