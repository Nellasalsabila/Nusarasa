"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function DetailOrderPage() {
  const params = useParams();
  const router = useRouter();

  const [order, setOrder] = useState<any>(null);

  useEffect(() => {
    const orders = JSON.parse(
      localStorage.getItem("kasirOrders") || "[]"
    );

    const selected = orders.find(
      (item: any) =>
        item.id.toString() === params.id
    );

    setOrder(selected);
  }, [params.id]);

  function handlePayment() {
    try {
      const payments = JSON.parse(
        localStorage.getItem("kasirPayments") || "[]"
      );

      payments.push({
        id: Date.now(),
        customer: order.customer,
        total: order.total,
        paymentMethod: "CASH",
        paymentStatus: "BERHASIL",
        items: order.items,
      });

      localStorage.setItem(
        "kasirPayments",
        JSON.stringify(payments)
      );

      const orders = JSON.parse(
        localStorage.getItem("kasirOrders") || "[]"
      );

      const updatedOrders = orders.map((item: any) =>
        item.id === order.id
          ? {
              ...item,
              status: "BERHASIL",
            }
          : item
      );

      localStorage.setItem(
        "kasirOrders",
        JSON.stringify(updatedOrders)
      );

      toast.success("Pembayaran berhasil");

      router.push("/kasir/payments");
    } catch (error) {
      console.error(error);
      toast.error("Gagal membuat pembayaran");
    }
  }

  if (!order) {
    return (
      <div className="p-8">
        Loading...
      </div>
    );
  }

  return (
    <main className="min-h-screen p-8">
      <div className="bg-white rounded-3xl p-8 shadow-sm">

        <h1 className="text-4xl font-black text-[#541A1A]">
          Detail Pesanan
        </h1>

        <div className="mt-6 space-y-2">

          <p>
            <span className="font-bold">
              Customer:
            </span>{" "}
            {order.customer}
          </p>

          <p>
            <span className="font-bold">
              Status:
            </span>{" "}
            {order.status}
          </p>

        </div>

        <div className="mt-8">
          <h2 className="text-2xl font-bold text-[#541A1A] mb-4">
            Daftar Menu
          </h2>

          <div className="space-y-3">
            {order.items.map((item: any) => (
              <div
                key={item.menuId}
                className="bg-[#f8f4ed] p-4 rounded-2xl flex justify-between"
              >
                <span>
                  {item.name}
                </span>

                <span>
                  x{item.quantity}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 bg-[#FFF8F2] p-6 rounded-3xl">

          <p className="text-gray-500">
            Total Pembayaran
          </p>

          <h2 className="text-4xl font-black text-[#541A1A]">
            Rp{" "}
            {order.total.toLocaleString("id-ID")}
          </h2>

        </div>

        {order.status !== "BERHASIL" && (
          <button
            onClick={handlePayment}
            className="w-full mt-8 bg-[#541A1A] text-white py-4 rounded-2xl cursor-pointer"
          >
            Bayar Sekarang
          </button>
        )}

      </div>
    </main>
  );
}