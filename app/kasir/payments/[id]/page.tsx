"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getOrderById } from "@/lib/order";
import { createPayment } from "@/lib/payment";
import { toast } from "sonner";

export default function PaymentDetailPage() {
  const params = useParams();
  const router = useRouter();

  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [paymentMethod, setPaymentMethod] =
    useState("CASH");

  useEffect(() => {
    fetchOrder();
  }, []);

  async function fetchOrder() {
    try {
      const data = await getOrderById(
        Number(params.id)
      );

      setOrder(data);
    } catch (error) {
      console.error(error);
      toast.error("Gagal mengambil detail order");
    } finally {
      setLoading(false);
    }
  }

  async function handlePayment() {
    try {
      await createPayment({
        orderId: order.id,
        paymentMethod,
        paymentStatus: "BERHASIL",
      });

      toast.success("Pembayaran berhasil");

      router.push("/kasir/payments");
    } catch (error: any) {
      toast.error(
        error.message || "Gagal membuat pembayaran"
      );
    }
  }

  if (loading) {
    return (
      <div className="p-8 text-center">
        Memuat data...
      </div>
    );
  }

  if (!order) {
    return (
      <div className="p-8 text-center">
        Order tidak ditemukan
      </div>
    );
  }

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 shadow-sm">
        <h1 className="text-4xl font-black text-[#541A1A]">
          Pembayaran
        </h1>

        <p className="text-gray-500 mt-2">
          Order #{order.id}
        </p>

        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <div className="bg-[#FFF8F2] rounded-3xl p-6">
            <p className="text-gray-500">Customer</p>

            <h2 className="text-xl font-bold text-[#541A1A] mt-2">
              {order.user?.name}
            </h2>
          </div>

          <div className="bg-[#FFF8F2] rounded-3xl p-6">
            <p className="text-gray-500">Menu</p>

            <h2 className="text-xl font-bold text-[#541A1A] mt-2">
              {order.menu?.name}
            </h2>
          </div>

          <div className="bg-[#FFF8F2] rounded-3xl p-6">
            <p className="text-gray-500">Quantity</p>

            <h2 className="text-xl font-bold text-[#541A1A] mt-2">
              {order.quantity}
            </h2>
          </div>

          <div className="bg-[#FFF8F2] rounded-3xl p-6">
            <p className="text-gray-500">Total</p>

            <h2 className="text-xl font-bold text-[#541A1A] mt-2">
              Rp{" "}
              {order.totalPrice?.toLocaleString(
                "id-ID"
              )}
            </h2>
          </div>
        </div>

        <div className="mt-8">
          <label className="block mb-2 font-medium">
            Metode Pembayaran
          </label>

          <select
            value={paymentMethod}
            onChange={(e) =>
              setPaymentMethod(e.target.value)
            }
            className="w-full border rounded-2xl p-4"
          >
            <option value="CASH">Cash</option>
            <option value="QRIS">QRIS</option>
            <option value="TRANSFER">
              Transfer
            </option>
          </select>
        </div>

        <button
          onClick={handlePayment}
          className="w-full mt-8 bg-[#541A1A] text-white py-4 rounded-2xl cursor-pointer"
        >
          Proses Pembayaran
        </button>
      </div>
    </main>
  );
}