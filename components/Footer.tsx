import Link from "next/link";
import { Zap, Github, Twitter, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <Zap className="h-6 w-6 text-primary" />
              <span className="font-heading font-bold text-xl text-white">
                NEXUS<span className="text-primary">AI</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Kami membantu bisnis bertransformasi dengan solusi aplikasi berbasis AI yang cepat, efisien, dan scalable. Masa depan pengembangan ada di sini.
            </p>
          </div>
          
          <div>
            <h3 className="text-slate-100 font-semibold mb-4">Perusahaan</h3>
            <ul className="space-y-3">
              <li><Link href="#" className="text-slate-400 hover:text-primary text-sm transition-colors">Tentang Kami</Link></li>
              <li><Link href="#" className="text-slate-400 hover:text-primary text-sm transition-colors">Karir</Link></li>
              <li><Link href="#" className="text-slate-400 hover:text-primary text-sm transition-colors">Blog</Link></li>
              <li><Link href="#" className="text-slate-400 hover:text-primary text-sm transition-colors">Kontak</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-slate-100 font-semibold mb-4">Legal</h3>
            <ul className="space-y-3">
              <li><Link href="#" className="text-slate-400 hover:text-primary text-sm transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="text-slate-400 hover:text-primary text-sm transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="text-slate-400 hover:text-primary text-sm transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} NexusAI Agency. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-slate-400 hover:text-white transition-colors">
              <Github className="h-5 w-5" />
            </a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors">
              <Twitter className="h-5 w-5" />
            </a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors">
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
