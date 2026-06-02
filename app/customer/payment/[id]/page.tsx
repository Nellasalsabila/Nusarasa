export default function PaymentDetailPage() {
  return (
    <main className="min-h-screen p-8">
      <div className="max-w-3xl mx-auto bg-white rounded-[35px] p-8">

        <h1 className="text-4xl font-black text-[#541A1A]">
          Detail Pembayaran
        </h1>

        <div className="mt-8 space-y-4">

          <div className="bg-[#f8f4ed] p-5 rounded-2xl">
            <p className="text-gray-500">
              Metode
            </p>

            <h2 className="font-bold">
              Transfer Bank
            </h2>
          </div>

          <div className="bg-[#f8f4ed] p-5 rounded-2xl">
            <p className="text-gray-500">
              Status
            </p>

            <h2 className="font-bold text-green-600">
              BERHASIL
            </h2>
          </div>

          <div className="bg-[#541A1A] text-white p-6 rounded-2xl">
            <p>Total Pembayaran</p>

            <h2 className="text-4xl font-black">
              Rp 50.000
            </h2>
          </div>

        </div>

      </div>
    </main>
  );
}