"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function OrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    const data = JSON.parse(
      localStorage.getItem("kasirOrders") || "[]"
    );

    console.log("DATA KASIR:", data);

    setOrders(data);
  }, []);

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-black text-[#541A1A] mb-8">
          Pesanan Masuk
        </h1>

        {orders.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 border text-center">
            <h2 className="text-2xl font-bold text-[#541A1A]">
              Belum Ada Pesanan
            </h2>

            <p className="text-gray-500 mt-2">
              Pesanan customer akan muncul di sini
            </p>
          </div>
        ) : (
          <div className="grid gap-6">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-3xl p-6 border shadow-sm"
              >
                <div className="flex justify-between items-start">

                  <div>
                    <h2 className="text-2xl font-bold text-[#541A1A]">
                      {order.customer}
                    </h2>

                    <p className="text-gray-500 mt-2">
                      Total:
                      {" "}
                      Rp {order.total.toLocaleString("id-ID")}
                    </p>

                    <p className="text-gray-500">
                      Jumlah Item:
                      {" "}
                      {order.items?.length}
                    </p>
                  </div>

                  <span className="px-4 py-2 rounded-full bg-yellow-100 text-yellow-700">
                    {order.status}
                  </span>

                </div>

                <div className="mt-6">
                  <Link
                    href={`/kasir/datapesanan/${order.id}`}
                    className="bg-[#541A1A] text-white px-5 py-3 rounded-2xl inline-block"
                  >
                    Lihat Detail
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </main>
  );
}