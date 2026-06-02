"use client";

import { useEffect, useState } from "react";
import { getUsers } from "@/lib/user";
import { User } from "@/types/user";
import Link from "next/link";

export default function CustomerList() {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  async function fetchUsers() {
    try {
      const data = await getUsers();

      const customers = data.filter((user) => user.role === "CUSTOMER");

      setUsers(customers);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div>
      <div className="mb-8">
        <input
          type="text"
          placeholder="Cari customer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-white rounded-3xl px-5 py-4 border border-[#f1ebe3] focus:outline-none focus:border-[#d4b38a]"
        />
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
        {users
          .filter((user) =>
            user.name.toLowerCase().includes(search.toLowerCase()),
          )
          .map((user) => (
            <div
              key={user.id}
              className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-lg transition border border-[#f1ebe3]"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-semibold text-[#541A1A]">
                    {user.name}
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">{user.email}</p>
                </div>

                <span className="bg-[#f8f4ed] text-[#541A1A] px-3 py-1 rounded-full text-sm">
                  #{user.id}
                </span>
              </div>

              <div className="mt-6">
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                  {user.role}
                </span>
              </div>
             
            </div>
          ))}
      </div>
    </div>
  );
}
