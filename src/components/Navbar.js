"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Lightbulb, Menu, X, ChevronDown, LogOut, UserRound, Bookmark } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import ThemeToggle from "./ThemeToggle";

const links=[{href:"/",label:"Home"},{href:"/ideas",label:"Ideas"},{href:"/add-idea",label:"Add Idea",private:true},{href:"/my-ideas",label:"My Ideas",private:true},{href:"/my-interactions",label:"My Interactions",private:true}];
export default function Navbar(){
 const {user,logout}=useAuth(); const path=usePathname(); const router=useRouter(); const [open,setOpen]=useState(false); const [profileOpen,setProfileOpen]=useState(false);
 const visible=links.filter(x=>!x.private||user);
 async function doLogout(){await logout();setProfileOpen(false);router.push("/");}
 return <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
  <div className="container-shell flex h-16 items-center justify-between gap-3">
   <Link href="/" className="flex items-center gap-2 text-xl font-black"><span className="grid h-9 w-9 place-items-center rounded-xl bg-violet-600 text-white"><Lightbulb size={20}/></span>IdeaVault</Link>
   <nav className="hidden items-center gap-1 lg:flex">{visible.map(x=><Link key={x.href} href={x.href} className={`rounded-lg px-3 py-2 text-sm font-bold ${path===x.href?'bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-200':'hover:bg-slate-100 dark:hover:bg-slate-900'}`}>{x.label}</Link>)}</nav>
   <div className="flex items-center gap-2"><ThemeToggle/>
    {!user?<div className="hidden gap-2 sm:flex"><Link className="btn btn-secondary" href="/login">Login</Link><Link className="btn btn-primary" href="/register">Register</Link></div>:
    <div className="relative"><button onClick={()=>setProfileOpen(v=>!v)} className="flex items-center gap-2 rounded-xl border border-slate-200 p-1.5 pr-2 dark:border-slate-700"><img src={user.photoURL||`https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName||'User')}`} alt="Profile" className="h-8 w-8 rounded-lg object-cover"/><span className="hidden max-w-28 truncate text-sm font-bold sm:block">{user.displayName||"User"}</span><ChevronDown size={15}/></button>
     {profileOpen&&<div className="card absolute right-0 mt-2 w-56 p-2"><div className="border-b border-slate-200 p-2 text-xs dark:border-slate-700"><b className="block truncate">{user.displayName||"IdeaVault User"}</b><span className="text-muted block truncate">{user.email}</span></div><Link onClick={()=>setProfileOpen(false)} className="flex items-center gap-2 rounded-lg p-2 text-sm font-bold hover:bg-slate-100 dark:hover:bg-slate-800" href="/profile"><UserRound size={16}/>Profile Management</Link><Link onClick={()=>setProfileOpen(false)} className="flex items-center gap-2 rounded-lg p-2 text-sm font-bold hover:bg-slate-100 dark:hover:bg-slate-800" href="/bookmarks"><Bookmark size={16}/>Bookmarks</Link><button onClick={doLogout} className="flex w-full items-center gap-2 rounded-lg p-2 text-sm font-bold text-red-600 hover:bg-red-50 dark:hover:bg-red-950"><LogOut size={16}/>Logout</button></div>}</div>}
    <button className="btn btn-secondary p-2.5 lg:hidden" onClick={()=>setOpen(v=>!v)}>{open?<X size={18}/>:<Menu size={18}/>}</button>
   </div>
  </div>
  {open&&<div className="container-shell pb-4 lg:hidden"><div className="card flex flex-col p-2">{visible.map(x=><Link onClick={()=>setOpen(false)} key={x.href} href={x.href} className="rounded-lg p-3 font-bold hover:bg-slate-100 dark:hover:bg-slate-800">{x.label}</Link>)}{!user&&<><Link onClick={()=>setOpen(false)} className="rounded-lg p-3 font-bold" href="/login">Login</Link><Link onClick={()=>setOpen(false)} className="rounded-lg p-3 font-bold text-violet-600" href="/register">Register</Link></>}</div></div>}
 </header>
}
