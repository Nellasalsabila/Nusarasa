"use client";

import { useEffect, useState } from "react";

export default function PaymentsPage() {
  const [payments, setPayments] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  useEffect(() => {
    const data = JSON.parse(
      localStorage.getItem("kasirPayments") || "[]"
    );

    console.log("PAYMENTS:", data);

    setPayments(data);
  }, []);

  const filteredPayments = payments.filter((payment) => {
    const matchSearch =
      payment.customer
        ?.toLowerCase()
        .includes(search.toLowerCase());

    const matchStatus =
      statusFilter === "ALL" ||
      payment.paymentStatus === statusFilter;

    return matchSearch && matchStatus;
  });

  const totalRevenue = filteredPayments.reduce(
    (sum, payment) => sum + payment.total,
    0
  );

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-black text-[#541A1A] mb-8">
          Data Pembayaran
        </h1>

        <div className="flex gap-4 mb-6">
          <input
            type="text"
            placeholder="Cari customer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 border rounded-2xl px-4 py-3"
          />

          <select
            value={statusFilter}
            onChange={(e) =>
              setStatusFilter(e.target.value)
            }
            className="border rounded-2xl px-4 py-3"
          >
            <option value="ALL">Semua</option>
            <option value="BERHASIL">BERHASIL</option>
            <option value="PROSES">PROSES</option>
            <option value="GAGAL">GAGAL</option>
          </select>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">

          <div className="bg-white rounded-3xl p-6">
            <p>Total Pembayaran</p>

            <h2 className="text-4xl font-black">
              {filteredPayments.length}
            </h2>
          </div>

          <div className="bg-white rounded-3xl p-6">
            <p>Total Pendapatan</p>

            <h2 className="text-4xl font-black">
              Rp {totalRevenue.toLocaleString("id-ID")}
            </h2>
          </div>

        </div>

        <div className="grid gap-6">

          {filteredPayments.map((payment) => (
            <div
              key={payment.id}
              className="bg-white rounded-3xl p-6 border"
            >
              <div className="flex justify-between">

                <div>
                  <h2 className="text-2xl font-bold">
                    {payment.customer}
                  </h2>

                  <p>
                    Metode:
                    {" "}
                    {payment.paymentMethod}
                  </p>
                </div>

                <span>
                  {payment.paymentStatus}
                </span>

              </div>

              <div className="mt-4 border-t pt-4 flex justify-between">

                <span>Total</span>

                <span className="font-bold">
                  Rp {payment.total.toLocaleString("id-ID")}
                </span>

              </div>
            </div>
          ))}

          {filteredPayments.length === 0 && (
            <div className="bg-white rounded-3xl p-8 text-center">
              Belum ada pembayaran
            </div>
          )}

        </div>

      </div>
    </main>
  );
}