"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { getMenus } from "@/lib/menu";
import MenuCard from "./menu-card";

export default function MenuList() {
  const [menus, setMenus] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  useEffect(() => {
    fetchMenus();
  }, []);

  async function fetchMenus() {
    const data = await getMenus();
    setMenus(data);
  }

  const filteredMenus = menus.filter((menu) => {
    const matchSearch = menu.name.toLowerCase().includes(search.toLowerCase());

    const matchCategory =
      category === "all" ||
      menu.category.name.toLowerCase() === category.toLowerCase();

    return matchSearch && matchCategory;
  });

  return (
    <div>
      <div className="space-y-4 mb-8">
        <div className="relative">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
            size={20}
          />

          <input
            type="text"
            placeholder="Cari nama menu..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-4 bg-white rounded-3xl border border-[#f1ebe3] shadow-sm focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-3">
          {["all", "Makanan", "Minuman", "Dessert"].map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`px-5 py-4 rounded-3xl font-medium transition shadow-sm  cursor-pointer ${
                category === item
                  ? "bg-[#541A1A] text-white"
                  : "bg-white text-[#541A1A] hover:bg-[#f8f4ed]"
              }`}
            >
              {item === "all" ? "Semua" : item}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredMenus.map((menu) => (
          <MenuCard key={menu.id} menu={menu} />
        ))}
      </div>
    </div>
  );
}
