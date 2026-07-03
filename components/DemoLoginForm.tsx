"use client";

import { useSearchParams } from "next/navigation";
import AuthCard from "@/components/AuthCard";

export default function DemoLoginForm() {
  const searchParams = useSearchParams();

  return <AuthCard mode="login" next={searchParams.get("next") || "/"} />;
}
