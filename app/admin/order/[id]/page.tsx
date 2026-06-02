import Link from "next/link";
import { getOrderById } from "@/lib/order";
import UpdateOrderStatus from "@/components/orders/updateorder";

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const order = await getOrderById(Number(id));

  return (
    <main className="min-h-screen p-8">
      {" "}
      <div className="max-w-5xl mx-auto">
        <Link
          href="/admin/order"
          className="inline-block mb-6 text-[#541A1A] font-semibold hover:underline"
        >
          ← Kembali ke Order
        </Link>

        <div className="bg-white rounded-[35px] p-8 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <div>
              <p className="text-gray-500">Order ID</p>

              <h1 className="text-4xl font-black text-[#541A1A]">
                #{order.id}
              </h1>
            </div>

            <span className="bg-[#f8f4ed] text-[#541A1A] px-4 py-2 rounded-full">
              {order.status}
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-[#FFF8F2] p-6 rounded-3xl">
              <p className="text-gray-500">Customer</p>

              <h2 className="text-xl font-bold text-[#541A1A] mt-2">
                {order.user?.name}
              </h2>
            </div>

            <div className="bg-[#FFF8F2] p-6 rounded-3xl">
              <p className="text-gray-500">Email</p>

              <h2 className="text-xl font-bold text-[#541A1A] mt-2">
                {order.user?.email}
              </h2>
            </div>

            <div className="bg-[#FFF8F2] p-6 rounded-3xl">
              <p className="text-gray-500">Menu</p>

              <h2 className="text-xl font-bold text-[#541A1A] mt-2">
                {order.menu?.name}
              </h2>
            </div>

            <div className="bg-[#FFF8F2] p-6 rounded-3xl">
              <p className="text-gray-500">Quantity</p>

              <h2 className="text-xl font-bold text-[#541A1A] mt-2">
                {order.quantity}
              </h2>
            </div>
          </div>

          <div className="mt-8 bg-[#541A1A] text-white rounded-3xl p-8">
            <p className="text-white/70">Total Harga</p>

            <h2 className="text-5xl font-black mt-2">
              Rp {order.totalPrice.toLocaleString("id-ID")}
            </h2>
          </div>

          <UpdateOrderStatus id={order.id} />
        </div>
      </div>
    </main>
  );
}
