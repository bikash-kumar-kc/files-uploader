"use client";
import { useAuthContext } from "@/src/app/lib/auth-context/AuthContextProvider";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";

const Protected = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuthContext();
  const router = useRouter();

  useEffect(() => {
    if (!loading || !user?.id || !user?.isLoggedIn) {
       router.push("/auth/login");
    }
  }, [user, loading, router]);

  if (loading) {
    return <p>loading...</p>;
  }

  if (!user.id) {
    return <p>User not found...</p>
  }
  return <>{children}</>;
};

export default Protected;
