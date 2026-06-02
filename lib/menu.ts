// src/lib/menu.ts

import { getCookie } from "@/lib/helper";

interface CreateMenuPayload {
  name: string;
  price: number;
  stock: number;
  categoryId: number;
}

export async function createMenu(
  data: CreateMenuPayload,
) {
  const token = await getCookie("token");

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/menu`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    },
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || "Gagal tambah menu",
    );
  }

  return result;
}

// ambil
export async function getMenus() {
  const token = await getCookie("token");

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/menu`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || "Gagal mengambil menu",
    );
  }

  return result;
}


//hapus
export async function deleteMenu(id: number) {
  const token = await getCookie("token");

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/menu/${id}`,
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
      result.message || "Gagal menghapus menu"
    );
  }

  return result;
}

// update
export async function updateMenu(
  id: number,
  data: {
    name: string;
    price: number;
    stock: number;
    categoryId: number;
  }
) {
 const token = await getCookie("token");

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/menu/${id}`,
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
    throw new Error(result.message);
  }

  return result;
}

//detail
export async function getMenuById(id: number) {
   const token = await getCookie("token");

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/menu/${id}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || "Gagal mengambil menu"
    );
  }

  return result;
}