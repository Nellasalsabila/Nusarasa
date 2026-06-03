"use client";

import { useEffect, useState } from "react";
import { getOrders } from "@/lib/order";
import { getPayments } from "@/lib/payment";
import {
  ShoppingCart,
  Wallet,
  BadgeDollarSign,
  CheckCircle,
} from "lucide-react";

export default function KasirHomePage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [payments, setPayments] = useState<any[]>([]);

  useEffect(() => {
    fetchDashboard();
  }, []);

  async function fetchDashboard() {
    try {
      const orderData = await getOrders();
      const paymentData = await getPayments();

      setOrders(orderData);
      setPayments(paymentData);
    } catch (error) {
      console.error(error);
    }
  }

  const totalOrders = orders.length;

  const totalPayments = payments.length;

  const totalRevenue = payments.reduce(
    (acc, payment) =>
      acc + (payment.order?.totalPrice || 0),
    0
  );

  const successPayments = payments.filter(
    (payment) =>
      payment.paymentStatus === "BERHASIL"
  ).length;

  const pendingPayments = payments.filter(
    (payment) =>
      payment.paymentStatus === "PROSES"
  ).length;

  const recentOrders = [...orders]
    .reverse()
    .slice(0, 5);

  const recentPayments = [...payments]
    .reverse()
    .slice(0, 5);

  return (
    <main className="min-h-screen p-8">
      {/* Banner */}
      <div className="relative rounded-[35px] h-[260px] overflow-hidden shadow-lg">
        <img
          src="/kasir.jpg"
          alt="kasir"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#541A1A]/90 via-[#541A1A]/60 to-transparent" />

        <div className="absolute inset-0 flex items-center px-12">
          <div>
            <h1 className="text-white text-5xl font-black">
              Dashboard Kasir
            </h1>

            <p className="text-white/80 mt-4 text-lg max-w-xl">
              Kelola pesanan, pembayaran,
              dan customer restoran dalam
              satu tempat.
            </p>
          </div>
        </div>
      </div>

      {/* Statistik */}
      <div className="grid md:grid-cols-2 xl:grid-cols-5 mt-7 gap-6">
        <div className="bg-white rounded-3xl p-6 shadow-sm">
          <ShoppingCart
            size={40}
            className="text-[#541A1A]"
          />

          <h2 className="mt-4 text-gray-500">
            Total Pesanan
          </h2>

          <p className="text-3xl font-black text-[#541A1A]">
            {totalOrders}
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm">
          <Wallet
            size={40}
            className="text-[#541A1A]"
          />

          <h2 className="mt-4 text-gray-500">
            Total Pembayaran
          </h2>

          <p className="text-3xl font-black text-[#541A1A]">
            {totalPayments}
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm">
          <BadgeDollarSign
            size={40}
            className="text-[#541A1A]"
          />

          <h2 className="mt-4 text-gray-500">
            Total Pendapatan
          </h2>

          <p className="text-2xl font-black text-[#541A1A]">
            Rp{" "}
            {totalRevenue.toLocaleString(
              "id-ID"
            )}
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm">
          <CheckCircle
            size={40}
            className="text-green-600"
          />

          <h2 className="mt-4 text-gray-500">
            Pembayaran Berhasil
          </h2>

          <p className="text-3xl font-black text-green-600">
            {successPayments}
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm">
          <Wallet
            size={40}
            className="text-yellow-600"
          />

          <h2 className="mt-4 text-gray-500">
            Menunggu Pembayaran
          </h2>

          <p className="text-3xl font-black text-yellow-600">
            {pendingPayments}
          </p>
        </div>
      </div>

      {/* Data terbaru */}
      <div className="grid lg:grid-cols-2 gap-6 mt-8">
        {/* Pesanan */}
        <div className="bg-white rounded-3xl p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-[#541A1A] mb-4">
            Pesanan Terbaru
          </h2>

          <div className="space-y-4">
            {recentOrders.length > 0 ? (
              recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex justify-between border-b pb-3"
                >
                  <div>
                    <p className="font-semibold">
                      {order.menu?.name}
                    </p>

                    <p className="text-sm text-gray-500">
                      {order.user?.name}
                    </p>
                  </div>

                  <span className="font-bold text-[#541A1A]">
                    #{order.id}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-gray-500">
                Belum ada pesanan
              </p>
            )}
          </div>
        </div>

        {/* Pembayaran */}
        <div className="bg-white rounded-3xl p-6 shadow-sm">
          <h2 className="text-2xl font-bold text-[#541A1A] mb-4">
            Pembayaran Terbaru
          </h2>

          <div className="space-y-4">
            {recentPayments.length > 0 ? (
              recentPayments.map(
                (payment) => (
                  <div
                    key={payment.id}
                    className="flex justify-between border-b pb-3"
                  >
                    <div>
                      <p className="font-semibold">
                        {
                          payment.order?.user
                            ?.name
                        }
                      </p>

                      <p className="text-sm text-gray-500">
                        {
                          payment.paymentMethod
                        }
                      </p>
                    </div>

                    <span
                      className={`font-semibold ${
                        payment.paymentStatus ===
                        "BERHASIL"
                          ? "text-green-600"
                          : "text-yellow-600"
                      }`}
                    >
                      {
                        payment.paymentStatus
                      }
                    </span>
                  </div>
                )
              )
            ) : (
              <p className="text-gray-500">
                Belum ada pembayaran
              </p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}