import { getCookie } from "./helper";

export async function getPayments() {
  const token = await getCookie("token");

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/payments`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || "Gagal mengambil pembayaran"
    );
  }

  return result;
}

export async function createPayment(data: {
  orderId: number;
  paymentMethod: string;
  paymentStatus: string;
}) {
  const token = await getCookie("token");

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/payments`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || "Gagal membuat pembayaran"
    );
  }

  return result;
}