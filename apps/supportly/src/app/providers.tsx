"use client";
import { AuthProvider, LangProvider, ToastHost } from "@orom/saas-kit";
import type { ReactNode } from "react";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <LangProvider>
      <AuthProvider app="supportly">
        <ToastHost>{children}</ToastHost>
      </AuthProvider>
    </LangProvider>
  );
}
