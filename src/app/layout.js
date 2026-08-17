import "./globals.css";
import Providers from "@/components/Providers"; import Navbar from "@/components/Navbar"; import Footer from "@/components/Footer"; import TitleManager from "@/components/TitleManager";
export const metadata={title:"IdeaVault – Startup Idea Sharing Platform",description:"Share, validate and refine startup ideas through community interaction."};
export default function RootLayout({children}){return <html lang="en" suppressHydrationWarning><body><Providers><TitleManager/><Navbar/><main className="min-h-[70vh]">{children}</main><Footer/></Providers></body></html>}
