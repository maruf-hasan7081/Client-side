"use client";
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import LoadingSpinner from "./LoadingSpinner";
export default function PrivateRoute({ children }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  useEffect(() => { if (!loading && !user) router.replace(`/login?redirect=${encodeURIComponent(pathname)}`); }, [loading,user,router,pathname]);
  if (loading || !user) return <LoadingSpinner label="Checking your session..." />;
  return children;
}
