"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function MenuButton() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    setIsOpen(false);
    router.push("/login");
  };
  return (
    <div className="relative z-50" ref={menuRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/50 bg-white/40 text-slate-700 backdrop-blur-sm transition hover:bg-white/60"
        aria-label="メニュー"
      >
        <i className="fa-solid fa-bars" />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full z-50 mt-2 w-44 overflow-hidden rounded-xl border border-white/70 bg-white/85 text-slate-700 shadow-[0_12px_30px_rgb(0,0,0,0.16)] backdrop-blur-md">
          <Link
            href="/foods"
            onClick={() => setIsOpen(false)}
            className="block px-4 py-2 transition hover:bg-white/80"
          >
            食材一覧
          </Link>
          <Link
            href="/recipes"
            onClick={() => setIsOpen(false)}
            className="block px-4 py-2 transition hover:bg-white/80"
          >
            料理一覧
          </Link>
          <button
            type="button"
            onClick={logout}
            className="block w-full px-4 py-2 text-left transition hover:bg-white/80"
          >
            ログアウト
          </button>
        </div>
      )}
    </div>
  );
}
