"use client";
import { AuthProvider, LangProvider, ToastHost } from "@orom/saas-kit";
import type { ReactNode } from "react";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <LangProvider>
      <AuthProvider app="clinicflow">
        <ToastHost>{children}</ToastHost>
      </AuthProvider>
    </LangProvider>
  );
}
