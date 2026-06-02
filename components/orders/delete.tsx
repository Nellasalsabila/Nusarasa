"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { deleteOrder } from "@/lib/order";

interface Props {
  id: number;
}

export default function DeleteOrderButton({ id }: Props) {
  const router = useRouter();

async function handleDelete() {
  toast("Hapus Order?", {
    description:
      "Order yang dihapus tidak dapat dikembalikan.",
    action: {
      label: "Hapus",
      onClick: async () => {
        try {
          await deleteOrder(id);

          toast.success(
            "Order berhasil dihapus"
          );

          router.refresh();
        } catch (error: any) {
          toast.error(
            error.message ||
              "Gagal menghapus order"
          );
        }
      },
    },
  });
}

  return (
    <button
      onClick={handleDelete}
      className="w-full bg-[#810B38] text-white px-4 py-2 rounded-xl font-medium cursor-pointer"
    >
      Hapus Order{" "}
    </button>
  );
}
