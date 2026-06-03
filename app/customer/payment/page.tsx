"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getCart, clearCart } from "@/lib/cart";
import { createOrder } from "@/lib/order";
import { getCurrentUser } from "@/lib/user";
import { toast } from "sonner";

export default function PaymentPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [method, setMethod] = useState("TRANSFER");

  const [cart, setCart] = useState<any[]>([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const cartData = getCart();

    setCart(cartData);

    const totalPrice = cartData.reduce(
      (sum: number, item: any) => sum + item.price * item.quantity,
      0,
    );

    setTotal(totalPrice);
  }, []);

  async function handleCheckout() {
    try {
      setLoading(true);

      const cart = getCart();

      const kasirOrders = JSON.parse(
        localStorage.getItem("kasirOrders") || "[]",
      );

      const newOrder = {
        id: Date.now(),
        customer: "Customer",
        items: cart,
        total,
        status: "MENUNGGU PEMBAYARAN",
        paymentMethod: method,
        createdAt: new Date().toISOString(),
      };

      kasirOrders.push(newOrder);

      localStorage.setItem("kasirOrders", JSON.stringify(kasirOrders));

      clearCart();

      toast.success("Pesanan berhasil dibuat");

      router.push("/customer/menu");
    } catch (error) {
      toast.error("Gagal membuat pesanan");
    } finally {
      setLoading(false);
    }
  }
  return (
    <main className="min-h-screen p-8">
      <div className="max-w-3xl mx-auto bg-white rounded-[35px] p-8 shadow-sm">
        <h1 className="text-4xl font-black text-[#541A1A]">Pembayaran</h1>

        <p className="text-gray-500 mt-2">Pilih metode pembayaran</p>

        <div className="grid gap-4 mt-8">
          <button
            onClick={() => setMethod("TRANSFER")}
            className={`p-5 rounded-2xl border text-left transition ${
              method === "TRANSFER"
                ? "bg-[#541A1A] text-white"
                : "hover:bg-[#f8f4ed]"
            }`}
          >
            Transfer Bank
          </button>

          <button
            onClick={() => setMethod("EWALLET")}
            className={`p-5 rounded-2xl border text-left transition ${
              method === "EWALLET"
                ? "bg-[#541A1A] text-white"
                : "hover:bg-[#f8f4ed]"
            }`}
          >
            E-Wallet
          </button>

          <button
            onClick={() => setMethod("QRIS")}
            className={`p-5 rounded-2xl border text-left transition ${
              method === "QRIS"
                ? "bg-[#541A1A] text-white"
                : "hover:bg-[#f8f4ed]"
            }`}
          >
            QRIS
          </button>
        </div>

        <div className="mt-8 bg-[#f8f4ed] p-6 rounded-2xl">
          <p className="text-gray-500">Total Pembayaran</p>

          <h2 className="text-4xl font-black text-[#541A1A]">
            Rp {total.toLocaleString("id-ID")}
          </h2>
        </div>

        <button
          onClick={handleCheckout}
          disabled={loading || cart.length === 0}
          className="w-full mt-6 bg-[#541A1A] text-white py-4 rounded-2xl disabled:opacity-50 cursor-pointer"
        >
          {loading ? "Memproses..." : "Buat Pesanan"}
        </button>
      </div>
    </main>
  );
}
