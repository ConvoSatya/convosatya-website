import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import RegisterForm from "@/components/RegisterForm";

export default function RegisterPage() {
  return (
    <main className="relative flex h-[100svh] flex-col overflow-hidden bg-[#020617] text-white">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(46,196,182,0.18),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.12),transparent_35%)]" />
      <Navbar />
      <section className="flex flex-1 items-center justify-center overflow-hidden px-6 py-6 pt-20">
        <Suspense
          fallback={
            <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.03] p-7 text-center text-slate-300 shadow-2xl shadow-black/30 backdrop-blur">
              Loading registration...
            </div>
          }
        >
          <RegisterForm />
        </Suspense>
      </section>
    </main>
  );
}
