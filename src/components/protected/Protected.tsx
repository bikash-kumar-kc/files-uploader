"use client";

import { useAuthContext } from "@/src/app/lib/auth-context/AuthContextProvider";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const Protected = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuthContext();
  const router = useRouter();

  const isAuthenticated = Boolean(user?.isLoggedIn);

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push("/auth/login");
    }
  }, [loading, isAuthenticated, router]);

  if (loading) {
    return null;
  }

  if (!isAuthenticated) {
    return null;
  }

  return <>{children}</>;
};

export default Protected;