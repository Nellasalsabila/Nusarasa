"use client";

import { useEffect, useState } from "react";
import { getCart, removeFromCart } from "@/lib/cart";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const [cart, setCart] = useState<any[]>([]);

  useEffect(() => {
    setCart(getCart());
  }, []);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  function handleDelete(menuId: number) {
    removeFromCart(menuId);

    setCart(getCart());
  }
  const router = useRouter();
  return (
    <main className="min-h-screen p-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-black text-[#541A1A] mb-8">
          Keranjang Saya
        </h1>

        {cart.length === 0 ? (
          <div className="bg-white p-10 rounded-3xl text-center">
            Keranjang kosong
          </div>
        ) : (
          <>
            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item.menuId}
                  className="bg-white p-6 rounded-3xl border"
                >
                  <div className="flex justify-between">
                    <div>
                      <h2 className="font-bold text-xl">{item.name}</h2>

                      <p>Qty : {item.quantity}</p>

                      <p>Rp {item.price.toLocaleString("id-ID")}</p>
                    </div>

                    <button
                      onClick={() => handleDelete(item.menuId)}
                      className="text-red-500"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-3xl p-6 mt-6">
              <div className="flex justify-between text-xl font-bold">
                <span>Total</span>

                <span>Rp {total.toLocaleString("id-ID")}</span>
              </div>

              <button
                onClick={() => router.push("/customer/payment")}
                className="w-full mt-6 bg-[#541A1A] text-white py-4 rounded-2xl cursor-pointer"
              >
                Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
