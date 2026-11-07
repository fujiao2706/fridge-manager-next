import type { ReactNode } from "react";
import AuthGuard from "@/components/layout/AuthGuard";
import NavBar from "@/components/layout/NavBar";

type Props = {
  children: ReactNode;
};

export default function ProtectedLayout({ children }: Props) {
  return (
    <AuthGuard>
      <NavBar />
      {children}
    </AuthGuard>
  );
}
