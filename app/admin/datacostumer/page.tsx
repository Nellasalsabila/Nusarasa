import CustomerList from "@/components/customer/customerlist";

export default function CustomerPage() {
  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-black text-[#541A1A]">
            Data Customer
          </h1>

          <p className="text-gray-500 mt-2">
            Kelola semua customer restoran
          </p>
        </div>
      </div>

      <CustomerList />
    </div>
  );
}