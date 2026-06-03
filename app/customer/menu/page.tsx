"use client";

import { useEffect, useState } from "react";
import { getMenus } from "@/lib/menu";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { addToCart } from "@/lib/cart";

export default function CustomerMenu() {
  const [menus, setMenus] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Semua");
  const router = useRouter();

  useEffect(() => {
    fetchMenus();
  }, []);

  async function fetchMenus() {
    try {
      const data = await getMenus();
      setMenus(data);
    } catch (error) {
      toast.error("Gagal mengambil menu");
      console.error(error);
    }
  }

  function handleAddCart(menu: any) {
    addToCart({
      menuId: menu.id,
      name: menu.name,
      price: menu.price,
      quantity: 1,
    });

    toast.success(`${menu.name} ditambahkan ke keranjang`);
  }

  const filteredMenus = menus.filter((menu) => {
    const matchSearch = menu.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory =
      category === "Semua" || menu.category?.name === category;
    return matchSearch && matchCategory;
  });

  return (
    <main className="min-h-screen p-8">
      <div className="bg-[#541A1A] rounded-[35px] p-10 text-white">
        <h1 className="text-4xl font-black">Temukan Menu Favoritmu</h1>
        <p className="mt-3 text-white/80 text-lg">
          Nikmati makanan dan minuman terbaik dari restoran kami.
        </p>
      </div>

      <div className="mt-8">
        <input
          type="text"
          placeholder="Cari menu..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-white rounded-3xl px-5 py-4 border border-[#f1ebe3] focus:outline-none focus:border-[#d4b38a]"
        />
      </div>

      <div className="flex flex-wrap gap-3 mt-6">
        {["Semua", "Makanan", "Minuman", "Dessert"].map((item) => (
          <button
            key={item}
            onClick={() => setCategory(item)}
            className={`px-5 py-3 rounded-2xl font-medium transition cursor-pointer ${
              category === item
                ? "bg-[#541A1A] text-white"
                : "bg-white text-[#541A1A]"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 mt-8">
        {filteredMenus.map((menu) => (
          <div
            key={menu.id}
            className="bg-white rounded-3xl p-6 border border-[#f1ebe3] shadow-sm hover:shadow-lg transition"
          >
            <div className="flex justify-between items-start">
              <div>
                <span className="bg-[#f8f4ed] text-[#541A1A] px-3 py-1 rounded-full text-xs font-medium">
                  {menu.category?.name}
                </span>
                <h3 className="text-2xl font-bold text-[#541A1A] mt-4">
                  {menu.name}
                </h3>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium ${
                  menu.stock > 0
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                Stock {menu.stock}
              </span>
            </div>

            <div className="mt-8">
              <p className="text-gray-500 text-sm">Harga</p>
              <p className="text-3xl font-bold text-[#541A1A]">
                Rp {menu.price.toLocaleString("id-ID")}
              </p>
            </div>

            <div className="flex gap-3 mt-8">
              <button
                onClick={() => handleAddCart(menu)}
                className="flex-1 bg-[#541A1A] text-white py-3 rounded-2xl cursor-pointer"
              >
                Tambah Keranjang
              </button>

              <button
                onClick={() => router.push("/customer/cart")}
                className="px-6 border border-[#541A1A] text-[#541A1A] rounded-2xl cursor-pointer"
              >
                Keranjang
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredMenus.length === 0 && (
        <div className="bg-white rounded-3xl p-12 text-center mt-8">
          <h2 className="text-2xl font-semibold text-[#541A1A]">
            Menu Tidak Ditemukan
          </h2>
          <p className="text-gray-500 mt-2">Coba gunakan kata kunci lain.</p>
        </div>
      )}
    </main>
  );
}
