import KasirLogout from "@/components/kasirlogout";
import KasirHome from "../home/page";

export default function LogoutKasirPage() {
  return (
    <>
      <KasirHome />

      <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40" />

      <div className="fixed inset-0 flex items-center justify-center z-50">
        <KasirLogout />
      </div>
    </>
  );
}