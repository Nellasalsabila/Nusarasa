import Link from "next/link";
import { getPayments } from "@/lib/payment";

export default async function PaymentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  try {
    const payments = await getPayments();

    const payment = payments.find(
      (item: any) => item.id === Number(id)
    );

    if (!payment) {
      return (
        <main className="min-h-screen p-8">
          <div className="bg-white rounded-3xl p-8">
            <h1 className="text-2xl font-bold text-red-500">
              Pembayaran tidak ditemukan
            </h1>
          </div>
        </main>
      );
    }

    return (
      <main className="min-h-screen p-8">
        <div className="max-w-5xl mx-auto">

          <Link
            href="/admin/pembayaran"
            className="inline-block mb-6 text-[#541A1A] font-semibold hover:underline"
          >
            ← Kembali ke Pembayaran
          </Link>

          <div className="bg-white rounded-[35px] p-8 shadow-sm">

            <div className="flex justify-between items-center mb-8">
              <div>
                <p className="text-gray-500">
                  Payment ID
                </p>

                <h1 className="text-4xl font-black text-[#541A1A]">
                  #{payment.id}
                </h1>
              </div>

              <span className="bg-[#f8f4ed] text-[#541A1A] px-4 py-2 rounded-full">
                {payment.paymentStatus || "-"}
              </span>
            </div>

            <div className="grid md:grid-cols-2 gap-6">

              <div className="bg-[#FFF8F2] p-6 rounded-3xl">
                <p className="text-gray-500">
                  Nama Customer
                </p>

                <h2 className="text-xl font-bold text-[#541A1A] mt-2">
                  {payment.order?.user?.name || "-"}
                </h2>
              </div>

              <div className="bg-[#FFF8F2] p-6 rounded-3xl">
                <p className="text-gray-500">
                  Email
                </p>

                <h2 className="text-xl font-bold text-[#541A1A] mt-2">
                  {payment.order?.user?.email || "-"}
                </h2>
              </div>

              <div className="bg-[#FFF8F2] p-6 rounded-3xl">
                <p className="text-gray-500">
                  Menu
                </p>

                <h2 className="text-xl font-bold text-[#541A1A] mt-2">
                  {payment.order?.menu?.name || "-"}
                </h2>
              </div>

              <div className="bg-[#FFF8F2] p-6 rounded-3xl">
                <p className="text-gray-500">
                  Quantity
                </p>

                <h2 className="text-xl font-bold text-[#541A1A] mt-2">
                  {payment.order?.quantity || 0}
                </h2>
              </div>

              <div className="bg-[#FFF8F2] p-6 rounded-3xl">
                <p className="text-gray-500">
                  Metode Pembayaran
                </p>

                <h2 className="text-xl font-bold text-[#541A1A] mt-2">
                  {payment.paymentMethod || "-"}
                </h2>
              </div>

              <div className="bg-[#FFF8F2] p-6 rounded-3xl">
                <p className="text-gray-500">
                  Status Pembayaran
                </p>

                <h2 className="text-xl font-bold text-[#541A1A] mt-2">
                  {payment.paymentStatus || "-"}
                </h2>
              </div>

            </div>

            <div className="mt-8 bg-[#541A1A] text-white rounded-3xl p-8">
              <p className="text-white/70">
                Total Pembayaran
              </p>

              <h2 className="text-5xl font-black mt-2">
                Rp{" "}
                {(payment.order?.totalPrice || 0).toLocaleString(
                  "id-ID"
                )}
              </h2>
            </div>

          </div>
        </div>
      </main>
    );
  } catch (error) {
    return (
      <main className="min-h-screen p-8">
        <div className="bg-white rounded-3xl p-8">
          <h1 className="text-2xl font-bold text-red-500">
            Gagal memuat detail pembayaran
          </h1>
        </div>
      </main>
    );
  }
}