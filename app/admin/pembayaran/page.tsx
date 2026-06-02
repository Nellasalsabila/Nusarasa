import PaymentList from "@/components/payment/paymentlist";

export default function PaymentPage() {
  return (
    <div className=" min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-light mb-2">
          Pembayaran
        </h1>

        <p className="text-gray-500 mb-8">
          Kelola semua pembayaran customer
        </p>

        <PaymentList />
      </div>
    </div>
  );
}