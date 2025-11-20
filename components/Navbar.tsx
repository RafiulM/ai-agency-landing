"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Zap } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <Zap className="h-6 w-6 text-primary" />
              <span className="font-heading font-bold text-xl tracking-tight text-white">
                NEXUS<span className="text-primary">AI</span>
              </span>
            </Link>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link href="#features" className="text-slate-300 hover:text-white transition-colors px-3 py-2 rounded-md text-sm font-medium">
                Layanan
              </Link>
              <Link href="#pricing" className="text-slate-300 hover:text-white transition-colors px-3 py-2 rounded-md text-sm font-medium">
                Harga
              </Link>
              <Link href="#contact" className="text-slate-300 hover:text-white transition-colors px-3 py-2 rounded-md text-sm font-medium">
                Kontak
              </Link>
              <Link href="/blog" className="text-slate-300 hover:text-white transition-colors px-3 py-2 rounded-md text-sm font-medium">
                Blog
              </Link>
              <Button variant="primary" size="sm">
                Mulai Sekarang
              </Button>
            </div>
          </div>
          
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link 
              href="#features" 
              className="text-slate-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium"
              onClick={() => setIsOpen(false)}
            >
              Layanan
            </Link>
            <Link 
              href="#pricing" 
              className="text-slate-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium"
              onClick={() => setIsOpen(false)}
            >
              Harga
            </Link>
            <Link 
              href="#contact" 
              className="text-slate-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium"
              onClick={() => setIsOpen(false)}
            >
              Kontak
            </Link>
            <Link 
              href="/blog" 
              className="text-slate-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium"
              onClick={() => setIsOpen(false)}
            >
              Blog
            </Link>
            <div className="pt-4">
              <Button variant="primary" className="w-full">
                Mulai Sekarang
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
