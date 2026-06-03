"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LogOut,
  Menu,
  LayoutGrid,
  CreditCard,
  DatabaseIcon,
} from "lucide-react";

export default function KasirSidebar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const menus = [
    {
      label: "Dashboard",
      href: "/kasir/home",
      icon: <LayoutGrid size={18} />,
    },
    {
      label: "Data Pesanan",
      href: "/kasir/datapesanan",
      icon: <DatabaseIcon size={18} />,
    },

    {
      label: "Data Pembayaran",
      href: "/kasir/payments",
      icon: <CreditCard size={18} />,
    }
  ];

  return (
    <>
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between bg-[#541A1A] text-white p-4">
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

      {/* Sidebar */}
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
          <p className="text-sm font-semibold">Kasir</p>
          <p className="text-xs text-white/70">Nusarasa</p>
        </div>

        {/* Menu */}
        <nav className="flex-1 px-4 space-y-2">
          {menus.map((menu) => {
            const isActive = pathname.startsWith(menu.href);

            return (
              <Link
                key={menu.label}
                href={menu.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-full transition
                ${
                  isActive
                    ? "bg-[#F1E2D1] text-[#541A1A] font-semibold"
                    : "text-[#F1E2D1]/80 hover:bg-[#810B38]"
                }`}
              >
                {menu.icon}
                <span className="text-sm">{menu.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
          <div className="px-20 pb-15">
          <button className="flex items-center gap-3 text-white hover:text-red-300 cursor-pointer">
            <LogOut size={16} />
            <Link href="/kasir/logoutkasir">
              <span className="text-sm">Logout</span>
            </Link>
          </button>
        </div>
      </aside>
    </>
  );
}