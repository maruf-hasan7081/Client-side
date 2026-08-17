"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const titles = {
  "/": "IdeaVault – Startup Idea Sharing Platform",
  "/ideas": "Ideas | IdeaVault",
  "/add-idea": "Add Idea | IdeaVault",
  "/my-ideas": "My Ideas | IdeaVault",
  "/my-interactions": "My Interactions | IdeaVault",
  "/profile": "Profile Management | IdeaVault",
  "/login": "Login | IdeaVault",
  "/register": "Register | IdeaVault",
};

export default function TitleManager() {
  const pathname = usePathname();

  useEffect(() => {
    document.title = pathname.startsWith("/ideas/") ? "Idea Details | IdeaVault" : (titles[pathname] || "404 | IdeaVault");
  }, [pathname]);

  return null;
}
