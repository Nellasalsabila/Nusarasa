  import { getCookie } from "@/lib/helper";

  export async function getOrders() {
    const token = await getCookie("token");

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/orders`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message);
    }

    return result;
  }
  // get orderid 

  export async function getOrderById(id: number) {
    const token = await getCookie("token");

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/orders/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.message || "Gagal mengambil detail order"
      );
    }

    return result;
  }


  // hapus
  export async function deleteOrder(id: number) {
    const token = await getCookie("token");

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/orders/${id}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.message || "Gagal menghapus order"
      );
    }

    return result;
  }
  //update
  export async function updateOrder(
    id: number,
    data: {
      status: string;
    }
  ) {
    const token = await getCookie("token");

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/orders/${id}`,
      {
        method: "PUT", 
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
        result.message || "Gagal update order"
      );
    }

    return result;
  }


  // Buat order baru

 export async function createOrder(data: {
  menuId: number;
  quantity: number;
}) {
  const token = await getCookie("token");

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/orders`,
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

  console.log(
  "CREATE ORDER RESULT:",
  JSON.stringify(result, null, 2)
);

console.log(
  "CREATE ORDER PAYLOAD:",
  JSON.stringify(data, null, 2)
);

  if (!response.ok) {
    throw new Error(
      result.message || "Gagal membuat order"
    );
  }

  return result;
}