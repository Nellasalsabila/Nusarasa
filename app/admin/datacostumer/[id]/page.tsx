import Link from "next/link";
import { getUserById } from "@/lib/user";

export default async function CustomerDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const user = await getUserById(Number(id));

  return (
    <main className="p-8 min-h-screen">
      <div className="max-w-4xl mx-auto">

        <Link
          href="/admin/customer"
          className="text-[#541A1A] font-semibold"
        >
          ← Kembali
        </Link>

        <div className="bg-white rounded-3xl p-8 mt-5 shadow-sm">

          <h1 className="text-4xl font-black text-[#541A1A] mb-8">
            Detail Customer
          </h1>

          <div className="grid md:grid-cols-2 gap-5">

            <div className="bg-[#FFF8F2] p-6 rounded-3xl">
              <p className="text-gray-500">ID</p>

              <h2 className="text-2xl font-bold mt-2">
                #{user.id}
              </h2>
            </div>

            <div className="bg-[#FFF8F2] p-6 rounded-3xl">
              <p className="text-gray-500">Role</p>

              <h2 className="text-2xl font-bold mt-2">
                {user.role}
              </h2>
            </div>

            <div className="bg-[#FFF8F2] p-6 rounded-3xl">
              <p className="text-gray-500">Nama</p>

              <h2 className="text-2xl font-bold mt-2">
                {user.name}
              </h2>
            </div>

            <div className="bg-[#FFF8F2] p-6 rounded-3xl">
              <p className="text-gray-500">Email</p>

              <h2 className="text-xl font-bold mt-2">
                {user.email}
              </h2>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}