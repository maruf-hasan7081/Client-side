"use client";
import { X } from "lucide-react";
export default function Modal({ open, title, children, onClose, width="max-w-2xl" }) {
  if (!open) return null;
  return <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/60 p-4" onMouseDown={onClose}>
    <div className={`card max-h-[90vh] w-full ${width} overflow-auto p-5`} onMouseDown={e=>e.stopPropagation()}>
      <div className="mb-4 flex items-center justify-between gap-3"><h2 className="text-xl font-black">{title}</h2><button className="btn btn-secondary p-2" onClick={onClose} aria-label="Close modal"><X size={18}/></button></div>
      {children}
    </div>
  </div>;
}
