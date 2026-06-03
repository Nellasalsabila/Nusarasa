"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { getCart, clearCart } from "@/lib/cart";

import { createOrder } from "@/lib/order";

export default function CheckoutPage() {
  const router = useRouter();

  const [cart, setCart] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setCart(getCart());
  }, []);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  async function handleCheckout() {
    try {
      setLoading(true);

      for (const item of cart) {
        await createOrder({
          menuId: item.menuId,
          quantity: item.quantity,
        });
      }

      const kasirOrders = JSON.parse(
        localStorage.getItem("kasirOrders") || "[]",
      );

      kasirOrders.push({
        id: Date.now(),
        customer: "Customer",
        total,
        status: "MENUNGGU PEMBAYARAN",
        items: cart,
      });

      localStorage.setItem("kasirOrders", JSON.stringify(kasirOrders));
      localStorage.setItem("kasirOrders", JSON.stringify(kasirOrders));

      clearCart();

      toast.success("Pesanan berhasil dibuat");

      router.push("/customer/payment");
    } catch (error: any) {
      console.error(error);

      toast.error(error.message || "Checkout gagal");
    } finally {
      setLoading(false);
    }
  }
  return (
    <main className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-black text-[#541A1A] mb-8">Checkout</h1>

        <div className="space-y-4">
          {cart.map((item) => (
            <div key={item.menuId} className="bg-white rounded-3xl p-6 border">
              <div className="flex justify-between">
                <div>
                  <h2 className="font-bold text-xl">{item.name}</h2>

                  <p>Qty : {item.quantity}</p>
                </div>

                <div className="font-bold">
                  Rp {(item.price * item.quantity).toLocaleString("id-ID")}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-[#FFF8F2] rounded-3xl p-6 mt-6">
          <div className="flex justify-between">
            <span className="text-xl font-bold">Total</span>

            <span className="text-3xl font-black text-[#541A1A]">
              Rp {total.toLocaleString("id-ID")}
            </span>
          </div>

          <button
            onClick={handleCheckout}
            disabled={loading}
            className="w-full mt-6 bg-[#541A1A] text-white py-4 rounded-2xl cursor-pointer"
          >
            {loading ? "Memproses..." : "Buat Pesanan"}
          </button>
        </div>
      </div>
    </main>
  );
}
