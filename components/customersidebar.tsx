"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LogOut,
  Menu,
  LayoutGrid,
  UtensilsCrossed,
  ShoppingBasket,
  Banknote,
} from "lucide-react";

export default function CustomerSidebar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const menus = [
    {
      name: "Dashboard",
      href: "/customer/home",
      icon: <LayoutGrid size={18} />,
    },
    {
      name: "Menu",
      href: "/customer/menu",
      icon: <UtensilsCrossed size={18} />,
    },

    {
      name: " Pembayaran",
      href: "/customer/payment",
      icon: <Banknote size={18} />,
    },

    {
      name: "Keranjang",
      href: "/customer/cart",
      icon: <ShoppingBasket size={18}/>
    }
    
  ];

  return (
    <>
      <div className="md:hidden flex items-center justify-between bg-[#541A1A] text-white p-4 ">
        <button onClick={() => setOpen(true)}>
          <Menu />
        </button>
      </div>

      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}
      <aside
        className={`
            fixed z-50 top-0 left-0 h-full w-60
            bg-[#541A1A] text-[#F1E2D1]
            transform transition-transform duration-300
            ${open ? "translate-x-0" : "-translate-x-full"}
            md:translate-x-0
            rounded-tr-[6rem] rounded-br-[6rem]
            flex flex-col
           
  `}
      >
        <div className="flex flex-col items-center mt-16 mb-12 px-6">
          <div className="w-16 h-16 rounded-full bg-white mb-3 ring-4 ring-white/30" />
          <p className="text-sm font-semibold">Customer</p>
          <p className="text-xs text-white/70">Nusarasa</p>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          {menus.map((menu) => {
            const isActive = pathname.startsWith(menu.href);

            return (
              <Link
                key={menu.name}
                href={menu.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-full transition
            ${
              isActive
                ? "bg-[#F1E2D1] text-[#541A1A] font-semibold"
                : "text-[#F1E2D1]/80 hover:bg-[#810B38]"
            }
          `}
              >
                {menu.icon}
                <span className="text-sm">{menu.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="px-20 pb-15">
          <button className="flex items-center gap-3 text-white hover:text-red-300 cursor-pointer">
            <LogOut size={16} />
            <Link href="/customer/logoutcostumer">
              <span className="text-sm">Logout</span>
            </Link>
          </button>
        </div>
      </aside>
    </>
  );
}
