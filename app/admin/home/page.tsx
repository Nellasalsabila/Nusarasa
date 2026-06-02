"use client";
import { useEffect, useState } from "react";
import { getMenus } from "@/lib/menu";
import { getOrders } from "@/lib/order";
import { getUsers } from "@/lib/user";
import { getPayments } from "@/lib/payment";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export default function AdminHome() {
  const [totalMenu, setTotalMenu] = useState(0);
  const [totalOrder, setTotalOrder] = useState(0);
  const [totalCustomer, setTotalCustomer] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);

  const [recentPayments, setRecentPayments] = useState<any[]>([]);
  const [chartData, setChartData] = useState<any[]>([]);
  
  useEffect(() => {
    fetchDashboard();
  }, []);

  async function fetchDashboard() {
    try {
      const menus = await getMenus();
      const orders = await getOrders();
      const users = await getUsers();
      const payments = await getPayments();

      setTotalMenu(menus.length);

      setTotalOrder(orders.length);

      setTotalCustomer(
        users.filter((user: any) => user.role === "CUSTOMER").length,
      );

      const revenue = payments.reduce(
        (total: number, payment: any) => total + payment.order.totalPrice,
        0,
      );

      setTotalRevenue(revenue);

      setRecentPayments(payments.slice(0, 5));

      const chart = payments.slice(0, 7).map((payment: any, index: number) => ({
        name: `#${index + 1}`,
        total: payment.order.totalPrice,
      }));

      setChartData(chart);
    } catch (error) {
      console.error(error);
    }
  }
  return (
    <main className="min-h-screen p-8 ">
      <div className="relative rounded-[35px] h-[260px] overflow-hidden shadow-lg">
        <img
          src="/homeadmin.jpg"
          alt="admin"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#541A1A]/90 via-[#541A1A]/60 to-transparent" />

        <div className="absolute inset-0 flex items-center px-12">
          <div>
            <h1 className="text-white text-5xl font-black">Dashboard Admin</h1>

            <p className="text-white/80 mt-4 text-lg max-w-xl">
              Kelola menu, pesanan, pembayaran, dan customer restoran dalam satu
              tempat.
            </p>

            <button className="mt-6 bg-white text-[#541A1A] px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition">
              Kelola Restoran
            </button>
          </div>
        </div>
      </div>

      <section className="grid lg:grid-cols-4 md:grid-cols-2 gap-6 mt-8">
        <div className="bg-white rounded-3xl p-6 shadow-sm">
          <p className="text-gray-500">Total Menu</p>
          <h2 className="text-4xl font-bold text-[#541A1A] mt-3">
            {totalMenu}
          </h2>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm">
          <p className="text-gray-500">Total Pesanan</p>
          <h2 className="text-4xl font-bold text-[#541A1A] mt-3">
            {totalOrder}
          </h2>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm">
          <p className="text-gray-500">Total Customer</p>
          <h2 className="text-4xl font-bold text-[#541A1A] mt-3">
            {totalCustomer}
          </h2>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm">
          <p className="text-gray-500">Total Pendapatan</p>
          <h2 className="text-3xl font-bold text-[#541A1A] mt-3">
            Rp {totalRevenue.toLocaleString("id-ID")}
          </h2>
        </div>
      </section>

      <section className="grid lg:grid-cols-3 gap-6 mt-8">
        <div className="lg:col-span-2 bg-white rounded-3xl p-8 shadow-sm">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-[#541A1A]">
              Statistik Penjualan
            </h2>

            <span className="text-sm text-gray-500">Bulan Ini</span>
          </div>

          <div className="h-[320px] mt-6">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient
                    id="salesGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="5%" stopColor="#8B5E3C" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="#8B5E3C" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid strokeDasharray="3 3" vertical={false} />

                <XAxis dataKey="name" tickLine={false} axisLine={false} />

                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="total"
                  stroke="#8B5E3C"
                  strokeWidth={4}
                  fill="url(#salesGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-[#541A1A] mb-6">
            Aktivitas Terbaru
          </h2>

          <div className="space-y-4">
            {recentPayments.map((payment) => (
              <div
                key={payment.id}
                className="border-l-4 border-[#541A1A] pl-4"
              >
                <p className="font-medium">{payment.order.user.name}</p>

                <p className="text-sm text-gray-500">
                  {payment.order.menu.name}
                </p>

                <span className="text-xs text-[#541A1A] font-semibold">
                  Rp {payment.order.totalPrice.toLocaleString("id-ID")}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
