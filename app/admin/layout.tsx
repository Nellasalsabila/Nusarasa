import AdminSidebar from "@/components/adminsidebar";


export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative">
      <AdminSidebar />

    
      <main className="md:ml-64 min-h-screen ">
        {children}
      </main>
    </div>
  );
}
