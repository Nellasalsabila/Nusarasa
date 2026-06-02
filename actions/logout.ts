"use server";

import { removeCookie } from "@/lib/helper";



export async function logout() {
  await removeCookie("token");
}