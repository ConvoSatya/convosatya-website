"use client";

import { useSearchParams } from "next/navigation";
import AuthCard from "@/components/AuthCard";

export default function RegisterForm() {
  const searchParams = useSearchParams();

  return (
    <AuthCard
      mode="signup"
      next={searchParams.get("next") || "/"}
      initialEmail={searchParams.get("email") || ""}
    />
  );
}
