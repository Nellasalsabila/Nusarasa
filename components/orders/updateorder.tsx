"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { updateOrder } from "@/lib/order";

export default function UpdateOrderStatus({ id }: { id: number }) {
  const router = useRouter();

  const [status, setStatus] = useState("PROCESS");

  async function handleUpdate() {
  try {
    const result = await updateOrder(id, {
      status,
    });

    console.log("UPDATE RESULT:", result);

    toast.success("Status order berhasil diperbarui");

    router.push("/admin/order");
    router.refresh();
  } catch (error: any) {
    toast.error(error.message);
  }
}


  return (
    <div className="mt-8 bg-white rounded-3xl p-6 shadow-sm">
      {" "}
      <h2 className="text-xl font-bold text-[#541A1A] mb-4">
        Update Status Order{" "}
      </h2>
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="border p-3 rounded-xl w-full"
      >
        <option value="PENDING">Pending</option>

        <option value="PROCESS">Diproses</option>

        <option value="COMPLETED">Selesai</option>
      </select>
      <button
        onClick={handleUpdate}
        className="mt-4 bg-[#541A1A] text-white px-5 py-3 rounded-xl cursor-pointer"
        
      >
        Simpan Status
      </button>
      
    </div>
  );
}
