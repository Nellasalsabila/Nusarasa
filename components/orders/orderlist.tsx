"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { getOrders } from "@/lib/order";
import DeleteOrderButton from "@/components/orders/delete";
import { Order } from "@/types/order";

export default function OrderList() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchOrders();
  }, []);

  async function fetchOrders() {
    try {
      const data = await getOrders();

      setOrders(data);
    } catch (error: any) {
      console.error(error);

      toast.error(error.message || "Gagal mengambil data order");
    }
  }

  return (
    <div>
      {" "}
      <div className="mb-8">
        <input
          type="text"
          placeholder="Cari customer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-white rounded-3xl px-5 py-4 border border-[#f1ebe3] focus:outline-none focus:border-[#d4b38a]"
        />{" "}
      </div>
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
        {orders
          .filter((order) =>
            order.user.name.toLowerCase().includes(search.toLowerCase()),
          )
          .map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-[#f1ebe3]"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-[#541A1A]">
                    {order.user.name}
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">
                    {order.user.email}
                  </p>
                </div>

                <span className="bg-[#f8f4ed] text-[#541A1A] px-3 py-1 rounded-full text-sm font-medium">
                  #{order.id}
                </span>
              </div>

              <div className="mt-6 bg-[#f8f4ed] rounded-2xl p-4">
                <p className="text-gray-500 text-sm">Menu</p>

                <p className="font-semibold text-[#541A1A] text-lg">
                  {order.menu.name}
                </p>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-500">Quantity</span>

                  <span className="font-medium">{order.quantity}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500">Harga Satuan</span>

                  <span className="font-medium">
                    Rp {order.menu.price.toLocaleString("id-ID")}
                  </span>
                </div>

                <div className="border-t pt-3 flex justify-between">
                  <span className="font-medium">Total</span>

                  <span className="text-xl font-bold text-[#541A1A]">
                    Rp {order.totalPrice.toLocaleString("id-ID")}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between">
                <span className="text-xs text-gray-400">
                  {new Date(order.createdAt).toLocaleDateString("id-ID")}
                </span>

                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium">
                  Selesai
                </span>
              </div>

              <div className="mt-4">
                <DeleteOrderButton id={order.id} />
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
