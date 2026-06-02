"use client";

import { useEffect, useState } from "react";
import { getPayments } from "@/lib/payment";
import { Payment } from "@/types/payment";
import { toast } from "sonner";
import Link from "next/link";

export default function PaymentList() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  async function fetchPayments() {
    try {
      setLoading(true);
      const data = await getPayments();
      setPayments(data);
    } catch (error: any) {
      toast.error(error.message || "Gagal mengambil data pembayaran");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchPayments();
  }, []);

  const filteredPayments = payments.filter((payment) =>
    payment.order?.user?.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="mb-8">
        <input
          type="text"
          placeholder="Cari customer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-white rounded-3xl px-5 py-4 border border-[#f1ebe3] focus:outline-none focus:border-[#d4b38a]"
        />
      </div>

      {loading ? (
        <p className="text-center text-gray-500">Memuat data...</p>
      ) : filteredPayments.length === 0 ? (
        <div className="bg-white rounded-3xl p-10 text-center mt-8">
          <p className="text-gray-500">Belum ada data pembayaran</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {filteredPayments.map((payment) => (
            <div
              key={payment.id}
              className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-[#f1ebe3]"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-semibold text-[#541A1A]">
                    {payment.order.user.name}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {payment.order.user.email}
                  </p>
                </div>
                <span className="bg-[#f8f4ed] text-[#541A1A] px-3 py-1 rounded-full text-sm font-medium">
                  #{payment.id}
                </span>
              </div>

              <div className="mt-5 bg-[#f8f4ed] rounded-2xl p-4">
                <p className="text-gray-500 text-sm">Menu</p>
                <p className="font-semibold text-[#541A1A] text-lg">
                  {payment.order.menu.name}
                </p>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-500">Metode</span>
                  <span className="font-medium">{payment.paymentMethod}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500">Status</span>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      payment.paymentStatus === "BERHASIL"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {payment.paymentStatus}
                  </span>
                </div>

                <div className="border-t pt-3 flex justify-between">
                  <span className="font-medium">Total</span>
                  <span className="text-xl font-bold text-[#541A1A]">
                    Rp {payment.order.totalPrice.toLocaleString("id-ID")}
                  </span>
                </div>

                <Link
                  href={`/admin/pembayaran/${payment.id}`}
                  className="block w-full mt-5 bg-[#541A1A] text-white text-center py-3 rounded-2xl hover:opacity-90 transition"
                >
                  Detail Pembayaran
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}