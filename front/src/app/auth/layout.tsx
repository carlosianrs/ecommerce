import Image from "next/image";
import { redirect } from "next/navigation";
import React from "react";
import { getTokenAuthenticated } from "../lib/session";

export default async function AuthLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const authenticated = await getTokenAuthenticated();
  if (authenticated) {
    redirect('/')
  }

  return (
    <div className="relative flex min-h-svh items-center justify-center bg-muted">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.15),transparent_60%)]" />

      <div className="relative flex w-full max-w-sm md:max-w-3xl flex-col gap-6 px-4 sm:px-0">
        {children}
      </div>
    </div>
  )
}