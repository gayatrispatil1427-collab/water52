"use client";

import { redirect } from "next/navigation";

export default function TechnicianLoginRedirect() {
  redirect("/technician");
  return null;
}
