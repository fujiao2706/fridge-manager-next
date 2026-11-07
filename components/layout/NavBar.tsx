"use client";

import Link from "next/link";
import MenuButton from "./MenuButton";

export default function NavBar() {
  return (
    <nav className="sticky top-0 z-40 border-b border-white/30 bg-white/30 px-4 py-3 text-slate-800 backdrop-blur-md">
      <div className="flex items-center justify-between">
        <Link href="/" className="nunito text-lg font-bold tracking-wide">
          FridgeManager
        </Link>
        <MenuButton />
      </div>
    </nav>
  );
}
