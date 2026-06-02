import FormMenu from "@/components/menu/form-menu";
import MenuList from "@/components/menu/menu-list";

export default function MenuPage() {
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6 ">
        <h1 className="text-3xl font-bold">
          Daftar Menu
        </h1>

        <FormMenu />
      </div>

      <MenuList />
    </div>
  );
}