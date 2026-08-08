"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/menu", label: "献立", icon: "🍳" },
  { href: "/cleaning", label: "お掃除", icon: "✨" },
];

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#e8e6e3]/95 backdrop-blur-md border-t border-[#bbb8b3]">
      <div className="max-w-md mx-auto flex">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex-1 flex flex-col items-center py-3 transition-colors ${
                isActive
                  ? "text-[#c75d2a]"
                  : "text-[#999] hover:text-[#666]"
              }`}
            >
              <span className="text-2xl">{item.icon}</span>
              <span className={`text-xs mt-0.5 ${isActive ? "font-bold" : ""}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
