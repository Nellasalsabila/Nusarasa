import Link from "next/link";
import { getOrders } from "@/lib/order";
import DeleteOrderButton from "@/components/orders/delete";

export default async function AdminOrderPage() {
  const orders = await getOrders();

  console.log("ORDERS:", JSON.stringify(orders, null, 2));

  return (
    <main className="min-h-screen p-8">
      {" "}
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-4xl font-black text-[#541A1A]">Data Order</h1>

            <p className="text-gray-500 mt-2">
              Kelola seluruh pesanan customer
            </p>
          </div>

          <div className="mt-4 md:mt-0 bg-white border border-[#f1ebe3] px-8 py-5 rounded-2xl">
            <p className="text-sm text-gray-500">Total Order</p>

            <h2 className="text-2xl font-bold text-[#541A1A] mt-1 text-center">
              {orders.length}
            </h2>
          </div>
        </div>

        <div className="mb-8">
          <input
            type="text"
            placeholder="Cari customer..."
            className="w-full bg-white border border-[#f1ebe3] rounded-3xl px-5 py-4 focus:outline-none"
          />
        </div>

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-[#541A1A] text-white">
                  <th className="p-4 text-left">ID</th>

                  <th className="p-4 text-left">Customer</th>

                  <th className="p-4 text-left">Menu</th>

                  <th className="p-4 text-left">Qty</th>

                  <th className="p-4 text-left">Total</th>

                  <th className="p-4 text-left">Status</th>

                  <th className="p-4 text-left">Tanggal</th>

                  <th className="p-4 text-center">Aksi</th>
                </tr>
              </thead>

              <tbody>
                {orders.map((order: any) => (
                  <tr key={order.id} className="border-b hover:bg-[#FFF8F2]">
                    <td className="p-4 font-bold text-[#541A1A]">
                      #{order.id}
                    </td>

                    <td className="p-4">
                      <div>
                        <p className="font-semibold">{order.user?.name}</p>

                        <p className="text-sm text-gray-500">
                          {order.user?.email}
                        </p>
                      </div>
                    </td>

                    <td className="p-4">{order.menu?.name}</td>

                    <td className="p-4">{order.quantity}</td>

                    <td className="p-4 font-semibold">
                      Rp {order.totalPrice?.toLocaleString("id-ID")}
                    </td>

                    <td className="p-4">
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium">
                        {order.payment?.paymentStatus || "-"}
                      </span>
                    </td>

                    <td className="p-4">
                      {new Date(order.createdAt).toLocaleDateString("id-ID")}
                    </td>

                    <td className="p-4">
                      <div className="flex gap-2 justify-center">
                        <Link
                          href={`/admin/order/${order.id}`}
                          className="bg-[#541A1A] text-white px-4 py-2 rounded-xl"
                        >
                          Detail
                        </Link>

                        <DeleteOrderButton id={order.id} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {orders.length === 0 && (
            <div className="py-20 text-center">
              <h2 className="text-xl font-semibold text-gray-500">
                Belum ada order
              </h2>

              <p className="text-gray-400 mt-2">
                Data order customer akan muncul di sini
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
