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

  console.log("STATUS:", response.status);
  console.log("RESULT:", result);

  if (!response.ok) {
    throw new Error(
      result.message || "Gagal mengambil data pembayaran"
    );
  }

  return result;
}