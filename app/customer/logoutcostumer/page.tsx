"use client";

import CustomerHome from "../home/page";
import CustomerLogout from "@/components/customerlogout";

export default function LogoutPage() {
  return (
    <>
      <CustomerHome />
      <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40" />
      <div className="fixed inset-0 flex items-center justify-center z-50">
        <CustomerLogout />
      </div>
    </>
  );
}