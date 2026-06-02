import CustomerSidebar from "@/components/customersidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative">
      <CustomerSidebar />

      <main className="md:ml-64 min-h-screen  p-6">{children}</main>
    </div>
  );
}
