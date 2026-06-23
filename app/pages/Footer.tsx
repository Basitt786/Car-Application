"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaFacebookF, FaYoutube} from "react-icons/fa";

const footerLinks = {
  SHOP: [
    { name: "Home",     href: "/" },
    { name: "BMW",      href: "/bmw" },
    { name: "Euro",     href: "/euro" },
    { name: "Supra",    href: "/supra" },
    { name: "Services", href: "/services" },
    { name: "Gallery",  href: "/gallery" },
  ],
  SUPPORT: [
    { name: "Service",      href: "/service" },
    { name: "Contact Us",   href: "/contact" },
    { name: "Reviews",      href: "/reviews" },
    { name: "FAQ",          href: "/faq" },
    { name: "Order Status", href: "/order-status" },
  ],
  POLICIES: [
    { name: "Privacy Policy",   href: "/privacy" },
    { name: "Refund Policy",    href: "/refund" },
    { name: "Shipping Policy",  href: "/shipping" },
    { name: "Terms of Service", href: "/terms" },
  ],
  "EXCLUSIVE DEALS": [
    { name: "Basket Vault",  href: "/basket-vault" },
    { name: "Limited Deals", href: "/limited-deals" },
    { name: "Gift Guide",    href: "/gift-guide" },
  ],
};

const Footer = () => {
  return (
    <footer className="bg-[#070707] border-t border-white/[0.06] pt-14 pb-8 px-4 sm:px-8 lg:px-16 text-white">

      <div className="w-full h-[2px] bg-gradient-to-r from-red-600 via-red-400 to-transparent mb-12 rounded-full" />

      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">

          <div className="col-span-2 sm:col-span-2 lg:col-span-1 flex flex-col gap-5">

          <div className="relative w-28 h-14 sm:w-20 sm:h-12 filter brightness-0 invert">
            <Image
                src="/logo.png"
                alt="Bimmer Plug"
                fill
                sizes="(max-width: 640px) 112px, 80px"
                className="object-contain object-left"
                priority
            />
            </div>

            <p className="text-[13px] text-gray-400 leading-relaxed max-w-[220px]">
              Bimmer Plug is the leading provider of premium carbon fiber parts
              and performance modifications for BMW and European luxury vehicles.
            </p>

            <div className="flex items-center gap-3 mt-1">
              <Link
                href="#"
                className="w-8 h-8 rounded-lg flex items-center justify-center bg-white/[0.04] border border-white/10 text-gray-400 hover:bg-blue-500/10 hover:border-blue-500/30 hover:text-blue-400 transition-all duration-300"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </Link>

              {[
                { icon: FaYoutube,   href: "#" },
                { icon: FaFacebookF,  href: "#" },
              ].map(({ icon: Icon, href }, i) => (
                <Link
                  key={i}
                  href={href}
                  className="
                    w-8 h-8 rounded-lg
                    flex items-center justify-center
                    bg-white/[0.04] border border-white/10
                    text-gray-400
                    hover:bg-blue-500/10 hover:border-red-500/30 hover:text-red-400
                    transition-all duration-300
                  "
                >
                  <Icon className="w-3.5 h-3.5" />
                </Link>
              ))}
            </div>

          </div>

          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section} className="flex flex-col gap-4">

              <h4 className="
                text-[10px] font-semibold uppercase tracking-[0.22em]
                text-red-500
              ">
                {section}
              </h4>

              <ul className="flex flex-col gap-2.5">
                {links.map(({ name, href }) => (
                  <li key={name}>
                    <Link
                      href={href}
                      className="
                        group flex items-center gap-1
                        text-[13px] text-gray-400
                        hover:text-white
                        transition-colors duration-200
                      "
                    >
                      {name}
                      <ArrowUpRight className="
                        w-3 h-3 opacity-0
                        group-hover:opacity-100
                        -translate-x-1 group-hover:translate-x-0
                        transition-all duration-200
                        text-cyan-400
                      " />
                    </Link>
                  </li>
                ))}
              </ul>

            </div>
          ))}

        </div>

      
        <div className="mt-12 mb-6 border-t border-white/[0.06]" />

     
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">

          <p className="text-[11px] text-gray-500 tracking-wide">
            © 2026 Bimmer Plug. All rights reserved.
          </p>


          <div className="flex items-center justify-center w-full gap-4 my-6">

            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-white/20" />
            
                <div className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-red-600"></span>
                </div>
                
                <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-white/20" />
                </div>

          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            <span className="text-[11px] text-gray-500 tracking-widest uppercase">
            Not Affiliated with OEM Manufacturers
            </span>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;