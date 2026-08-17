"use client";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
export default function ThemeToggle(){
 const {theme,setTheme,resolvedTheme}=useTheme(); const [mounted,setMounted]=useState(false); useEffect(()=>setMounted(true),[]);
 if(!mounted) return <span className="h-9 w-9"/>;
 const dark=(theme==="dark" || (theme==="system"&&resolvedTheme==="dark"));
 return <button className="btn btn-secondary p-2.5" onClick={()=>setTheme(dark?"light":"dark")} aria-label="Toggle theme">{dark?<Sun size={18}/>:<Moon size={18}/>}</button>
}
