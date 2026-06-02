"use client";

import { useState } from "react";
import Modal from "@/components/modal";
import { deleteMenu } from "@/lib/menu";
import { toast } from "sonner";

interface Props {
  id: number;
  name: string;
}

export default function DeleteMenu({
  id,
  name,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);

  async function handleDelete() {
    try {
      await deleteMenu(id);

      toast.success("Menu berhasil dihapus", {
        className: "bg-green-100 text-green-600",
      });

      setIsOpen(false);

      window.location.reload();
    } catch (error) {
      console.error(error);

      toast.error("Gagal menghapus menu", {
        className: "bg-rose-100 text-rose-600",
      });
    }
  }

  return (
    <div>
       <button
        onClick={() => setIsOpen(true)}
        className="border border-[#541A1A] text-[#541A1A] px-4 py-2 rounded-2xl hover:bg-[#f8f4ed] transition cursor-pointer"
      >
        Hapus
      </button>

      
      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Hapus Menu"
        
      >
        <div className="space-y-6">
          <div className="bg-[#f8f4ed] rounded-3xl p-4 ">
            <p className="text-gray-700">
              Yakin ingin menghapus menu
            </p>

            <p className="font-semibold text-[#541A1A] text-lg mt-1 ">
              {name}
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setIsOpen(false)}
              className="flex-1 border border-[#d4b38a] text-[#541A1A] py-3 rounded-2xl cursor-pointer hover:bg-[#f8f4ed] transition"
            >
              Batal
            </button>

            <button
              onClick={handleDelete}
              className="flex-1 bg-[#541A1A] hover:bg-[#810B38] text-white py-3 rounded-2xl  cursor-pointer transition"
            >
              Ya, Hapus
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}