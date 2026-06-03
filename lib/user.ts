import { User } from "@/types/user";
import { getCookie } from "./helper";

export async function getUsers(): Promise<User[]> {
  const token = await getCookie("token");

  console.log("TOKEN:", token);

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/users`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    }
  );

  console.log("STATUS USERS:", response.status);

  const result = await response.json();

  console.log("RESULT USERS:", result);

  if (!response.ok) {
    throw new Error(
      result.message || "Gagal mengambil data user"
    );
  }

  return result;
}

export async function getUserById(id: number) {
  const token = await getCookie("token");

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/users/${id}`,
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
      result.message || "Gagal mengambil detail user"
    );
  }

  return result;
}

export async function deleteUser(id: number) {
  const token = await getCookie("token");

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/users/${id}`,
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
      result.message || "Gagal menghapus user"
    );
  }

  return result;
}

export function getCurrentUser() {
  if (typeof window === "undefined") return null;

  const user = localStorage.getItem("user");

  return user ? JSON.parse(user) : null;
}