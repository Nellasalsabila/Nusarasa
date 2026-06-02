"use client";

import Modal from "@/components/modal";
import { updateMenu } from "@/lib/menu";
import { useState } from "react";
import { toast } from "sonner";
import { Menu } from "@/types/menu";

interface Props {
  menu: Menu;
}

export default function EditMenu({ menu }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  const [name, setName] = useState(menu.name);
  const [price, setPrice] = useState(String(menu.price));
  const [stock, setStock] = useState(String(menu.stock));
  const [categoryId, setCategoryId] = useState(String(menu.category.id));

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      await updateMenu(menu.id, {
        name,
        price: Number(price),
        stock: Number(stock),
        categoryId: Number(categoryId),
      });

      toast.success("Menu berhasil diupdate", {
        className: "bg-green-100 text-green-600",
      });

      setIsOpen(false);

      window.location.reload();
    } catch (error) {
      console.error(error);

      toast.error("Gagal update menu", {
        className: "bg-rose-100 text-rose-600",
      });
    }
  }

  return (
    <div>
      <button
        onClick={() => setIsOpen(true)}
        className="border border-[#541A1A] bg-[#541A1A] text-white px-6 py-2  cursor-pointer rounded-2xl hover:bg-[#810B38] transition"
      >
        Edit
      </button>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Edit Menu">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-2 font-medium">Nama Menu</label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border rounded-xl p-3"
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Harga</label>

            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full border rounded-xl p-3"
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Stock</label>

            <input
              type="number"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              className="w-full border rounded-xl p-3"
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-medium ">Kategori</label>

            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full border rounded-xl p-3 cursor-pointer"
            >
              <option value="1">Minuman</option>

              <option value="2">Makanan</option>

              <option value="3">Dessert</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-[#5b1313] text-white py-3 rounded-xl cursor-pointer"
          >
            Simpan Perubahan
          </button>
        </form>
      </Modal>
    </div>
  );
}
