"use client";

import Modal from "@/components/modal";
import { createMenu } from "@/lib/menu";
import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useState } from "react";

export default function FormMenu() {
  const [isOpen, setIsOpen] = useState(false);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [categoryId, setCategoryId] = useState("");

  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      await createMenu({
        name,
        price: Number(price),
        stock: Number(stock),
        categoryId: Number(categoryId),
      });

      toast.success("Menu berhasil ditambahkan", {
        className: "bg-green-100 text-green-600",
      });

      setName("");
      setPrice("");
      setStock("");
      setCategoryId("");

      setIsOpen(false);

      window.location.reload();
    } catch (error) {
      console.error(error);
      toast.error("Gagal menambahkan menu", {
        className: "bg-rose-100 text-rose-600",
      });
    }
  }

  return (
    <div>
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 bg-[#541A1A] hover:bg-[#810B38] text-white px-6 py-3  cursor-pointer rounded-3xl transition"
      >
        <Plus size={18} />
        Tambah Menu
      </button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Tambah Menu Baru"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-2 font-medium">Nama Menu</label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Mie Goreng"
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
              placeholder="12000"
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
              placeholder="20"
              className="w-full border rounded-xl p-3"
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">Kategori</label>

            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full border rounded-xl p-3"
              required
            >
              <option value="">Pilih Kategori</option>

              <option value="1">Minuman</option>

              <option value="2">Makanan</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-[#541A1A] hover:bg-[#810B38] text-white py-3 rounded-xl"
          >
            Simpan Menu
          </button>
        </form>
      </Modal>
    </div>
  );
}
