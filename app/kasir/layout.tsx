import KasirSidebar from "@/components/kasirsidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative">
      <KasirSidebar />

      <main className="md:ml-64 min-h-screen  ">{children}</main>
    </div>
  );
}
