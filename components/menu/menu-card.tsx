import { Menu } from "@/types/menu";
import EditMenu from "./edit-menu";
import DeleteMenu from "./delete-menu";

interface Props {
  menu: Menu;
}

export default function MenuCard({ menu }: Props) {
  return (
    <div className="bg-white rounded-3xl shadow-md p-5 hover:shadow-xl transition-all duration-300">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-bold text-gray-800">{menu.name}</h3>

          <p className="text-gray-500 mt-1">{menu.category.name}</p>
        </div>

        <span
          className={`px-3 py-1 rounded-full text-sm font-medium ${
            menu.stock > 0
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {menu.stock}
        </span>
      </div>

      <div className="mt-4">
        <p className="text-2xl font-bold text-[#5b1313]">
          Rp {menu.price.toLocaleString("id-ID")}
        </p>
      </div>

      <div className="flex gap-2 mt-5">
        <EditMenu menu={menu} />

        <DeleteMenu id={menu.id} name={menu.name} />
      </div>
    </div>
  );
}
