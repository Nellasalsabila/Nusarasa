import AdminLogoutCard from "@/components/adminlogoutcard";
import AdminHome from "../home/page";

export default function LogoutPage() {
  return (
    <>
  
      <AdminHome />

      <div className="fixed inset-0 bg-black/30 backdrop-blur-[3px] z-40" />

    
      <div className="fixed inset-0 flex items-center justify-center z-50">
        <AdminLogoutCard />
      </div>
    </>
  );
}