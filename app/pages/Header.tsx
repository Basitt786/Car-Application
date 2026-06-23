import { Button } from '@/components/ui/button';
import { CalendarCheck, Phone, Search, ShoppingCart } from 'lucide-react';
import React from 'react'
import NewsTicker from './NewsTicker';
import Image from 'next/image';
import MenuSheet from './MenuSheet';

const headerButtonBase =
  "h-8 gap-1.5 rounded-xl px-3 text-xs font-bold tracking-wide transition-all duration-300 active:scale-[0.98]";

const Header = () => {
  return (
    <>
    <div className="flex flex-col gap-3 bg-black p-4">
      <div className="flex flex-col items-stretch gap-4 lg:flex-row lg:items-center">
        <div className="flex shrink-0 flex-row justify-center gap-2 lg:justify-start">
          <Button
            size="xs"
            className={`${headerButtonBase} border-0 bg-gradient-to-r from-red-500 to-red-600 text-white shadow-[0_4px_14px_rgba(220,38,38,0.35)] hover:scale-[1.02] hover:from-red-400 hover:to-red-500 hover:shadow-[0_6px_18px_rgba(220,38,38,0.45)]`}
          >
            <CalendarCheck className="size-3.5" />
            Book Install
          </Button>

          <Button
            size="xs"
            variant="outline"
            className={`${headerButtonBase} border-white/20 bg-white/5 text-white backdrop-blur-sm hover:scale-[1.02] hover:border-white/40 hover:bg-white hover:text-black hover:shadow-[0_4px_14px_rgba(255,255,255,0.12)]`}
          >
            <Phone className="size-3.5" />
            Contact Us
          </Button>
        </div>

        <NewsTicker />
      </div>
    </div>

    <div className="w-full bg-[#0B0B0B] border-b border-white/5 text-white">
    <div className="max-w-7xl mx-auto flex justify-between items-center p-4 md:px-8">
    
        <div className="relative w-24 sm:w-32 md:w-[140px] aspect-[14/5] filter brightness-0 invert tracking-tight">
        <Image
            src="/logo.png"
            alt="bp-logo"
            fill
            className="object-contain"
            sizes="(max-width: 640px) 96px, (max-width: 768px) 128px, 140px"
            priority
        />
        </div>

   
        <div className="flex items-center gap-5 sm:gap-6">
        <Search className="w-5 h-5 sm:w-6 sm:h-6 cursor-pointer text-gray-400 hover:text-blue-500 transition-colors duration-200" />
        <ShoppingCart className="w-5 h-5 sm:w-6 sm:h-6 cursor-pointer text-gray-400 hover:text-blue-500 transition-colors duration-200" />
        <div className="text-gray-400 hover:text-blue-500 transition-colors duration-200">
            <MenuSheet />
        </div>
        </div>

    </div>
    </div>

    </>
    )
    }

export default Header