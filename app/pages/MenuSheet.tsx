"use client";

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import {
  Home,
  Car,
  Globe2,
  BadgeCheck,
  Settings,
  Images,
  ChevronRight,
  LogIn,
  BadgeDollarSign,
  X,
  Logs,
} from "lucide-react";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { name: "Home", link: "/", icon: Home },
  {
    name: "BMW",
    icon: Car,
    children: [
      { name: "BMW M2", link: "/bmw/m2" },
      { name: "BMW M3", link: "/bmw/m3" },
      { name: "BMW M4", link: "/bmw/m4" },
    ],
  },
  {
    name: "Euro",
    icon: Globe2,
    children: [
      { name: "Audi", link: "/euro/audi" },
      { name: "Mercedes", link: "/euro/mercedes" },
      { name: "Volkswagen", link: "/euro/volkswagen" },
    ],
  },
  { name: "Supra", link: "/supra", icon: BadgeCheck },
  { name: "Services", link: "/services", icon: Settings },
  { name: "Gallery", link: "/gallery", icon: Images },
];

const MenuSheet = () => {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState("");

  return (
    <Sheet modal={false}>
      <SheetTrigger asChild>
        <button
          className="
            group w-10 h-10 flex items-center justify-center rounded-xl
            bg-white/[0.03] border border-white/10 text-gray-400
            hover:text-red-500 hover:border-red-500/30 transition-all duration-300 cursor-pointer
          "
        >
          <Logs className="w-5 h-5" />
        </button>
      </SheetTrigger>

      {/* 🟢 Tailwind core keyframe animations enabled, transition-all duration added for smoothness */}
      <SheetContent
        side="left"
        className="
          fixed top-[72px] left-0 w-[85vw] max-w-[380px] h-[calc(100vh-72px)]
          bg-[#070707] border-r border-white/10 p-0 [&>button]:hidden text-white
          transition ease-in-out data-[state=open]:duration-500 data-[state=closed]:duration-300
        "
      >
        {/* 🟢 Framer Motion div removed from here because shadcn primitives native slide works flawlessly */}
        <div className="h-full w-full relative flex flex-col">
          <div className="h-[2px] bg-gradient-to-r from-red-600 via-red-500 to-transparent w-full" />

          <div className="absolute top-4 left-3 z-50">
            <SheetClose asChild>
              <button
                aria-label="Close menu"
                className="
                  w-9 h-9 flex items-center justify-center rounded-xl border border-transparent
                  bg-gradient-to-r from-red-600 to-red-500 text-white hover:from-red-500 hover:to-red-400
                  hover:shadow-[0_4px_12px_rgba(239,68,68,0.3)] transition-all duration-300 cursor-pointer
                "
              >
                <X className="w-4 h-4" />
              </button>
            </SheetClose>
          </div>

          <div className="flex flex-col h-full overflow-y-auto px-4 sm:px-6 pt-6 pb-24">
            <SheetHeader className="mb-6 mt-4">
              <div className="flex items-center gap-3">
                <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-white border border-red-500/20">
                  <Image src="/logo.png" alt="logo" fill sizes="48px" className="object-contain p-1.5" />
                </div>
                <div className="text-left">
                  <SheetTitle className="text-xs font-bold uppercase tracking-[0.15em] text-white">
                    Bimmer Garage
                  </SheetTitle>
                  <p className="text-[9px] uppercase tracking-widest text-gray-500 mt-0.5">
                    Performance Division
                  </p>
                </div>
              </div>
            </SheetHeader>

            <nav className="flex flex-col gap-2">
              {navItems.map(({ name, link, icon: Icon, children }) => {
                if (children) {
                  const isDropdownOpen = openMenu === name;
                  return (
                    <div key={name} className="w-full">
                      <button
                        onClick={() => setOpenMenu(isDropdownOpen ? "" : name)}
                        className="
                          w-full flex items-center justify-between px-3 py-3.5 rounded-xl
                          border border-white/5 bg-white/[0.01] hover:bg-white/[0.04]
                          transition-all duration-200 cursor-pointer
                        "
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-lg flex items-center justify-center border border-white/10 bg-white/[0.03] text-red-400">
                            <Icon className="w-4 h-4" />
                          </div>
                          <span className="text-xs uppercase tracking-widest text-gray-300 font-semibold">
                            {name}
                          </span>
                        </div>
                        <ChevronRight
                          className={`w-4 h-4 text-red-400 transition-transform duration-500 cubic-bezier(0.16,1,0.3,1) ${
                            isDropdownOpen ? "rotate-90 text-red-500" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isDropdownOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                            className="ml-12 mt-2 pl-2 border-l border-white/10 space-y-3 py-1 overflow-hidden"
                          >
                            {children.map((item) => (
                              <Link
                                key={item.link}
                                href={item.link}
                                className="block py-1 text-xs uppercase tracking-wider text-gray-400 hover:text-red-500 transition-colors duration-150"
                              >
                                {item.name}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                const active = link ? pathname === link : false;
                return (
                  <Link
                    key={name}
                    href={link || "/"}
                    className={`
                      flex items-center px-3 py-3.5 rounded-xl border transition-all duration-200
                      ${active ? "bg-red-500/10 border-red-500/30" : "border-white/5 hover:bg-white/[0.04]"}
                    `}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`
                          w-9 h-9 rounded-lg flex items-center justify-center border
                          ${active ? "bg-red-500/20 border-red-500/30 text-red-400" : "bg-white/[0.03] border-white/10 text-gray-500"}
                        `}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className={`text-xs uppercase tracking-widest font-semibold ${active ? "text-white" : "text-gray-400"}`}>
                        {name}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </nav>

            <div className="mt-auto pt-6 border-t border-white/10 space-y-4">
              <Link
                href="/login"
                className="
                  flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-red-500/30
                  bg-red-500/10 text-red-400 text-xs font-bold uppercase tracking-widest
                  hover:bg-red-600 hover:text-white transition-all duration-300
                "
              >
                <LogIn className="w-4 h-4" />
                Login
              </Link>
              <div className="flex justify-between items-center">
                <button className="flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] font-bold bg-red-500/10 border border-red-500/20 text-red-400 tracking-wider cursor-pointer">
                  <BadgeDollarSign className="w-3.5 h-3.5" />
                  USD
                </button>
              </div>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MenuSheet;