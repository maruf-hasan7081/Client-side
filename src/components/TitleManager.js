"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
export default function TitleManager() {
  const pathname = usePathname();
  useEffect(() => {
    const map = { "/":"IdeaVault – Startup Idea Sharing Platform", "/ideas":"Ideas | IdeaVault", "/add-idea":"Add Idea | IdeaVault", "/my-ideas":"My Ideas | IdeaVault", "/my-interactions":"My Interactions | IdeaVault", "/bookmarks":"Bookmarks | IdeaVault", "/profile":"Profile | IdeaVault", "/login":"Login | IdeaVault", "/register":"Register | IdeaVault" };
    document.title = pathname.startsWith("/ideas/") ? "Idea Details | IdeaVault" : (map[pathname] || "IdeaVault");
  }, [pathname]);
  return null;
}
