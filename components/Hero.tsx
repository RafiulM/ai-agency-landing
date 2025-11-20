import { Button } from "@/components/ui/Button";
import { ArrowRight, Code, Rocket, Zap } from "lucide-react";
import { Scene } from "@/components/3d/Scene";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden min-h-screen flex flex-col justify-center">
      {/* 3D Background Scene */}
      <Scene />
      
      {/* Static Background Effects - retained but toned down */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
         {/* Grid Pattern - reduced opacity */}
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" style={{ opacity: 0.05 }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center pointer-events-none">
        {/* Content wrapper with pointer-events-auto to ensure interactivity over canvas */}
        <div className="pointer-events-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/80 border border-slate-800 mb-8 animate-fade-in-up backdrop-blur-sm">
            <span className="flex h-2 w-2 rounded-full bg-primary"></span>
            <span className="text-xs font-medium text-slate-300 tracking-wide uppercase">AI-Powered Development</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
            Ubah Ide Menjadi Aplikasi <br className="hidden md:block" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-400">
                Dalam Hitungan Hari.
            </span>
            </h1>
            
            <p className="mt-6 text-lg md:text-xl text-slate-400 max-w-3xl mx-auto mb-10 leading-relaxed">
            Agensi pengembangan berbasis AI yang mempercepat transformasi digital Anda. 
            Kode berkualitas tinggi, biaya efisien, dan infrastruktur yang siap skala.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" variant="primary" className="w-full sm:w-auto gap-2 text-base px-8 h-12 shadow-xl shadow-cyan-500/20">
                Mulai Proyek Anda <ArrowRight className="h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto gap-2 text-base px-8 h-12 bg-slate-900/50 backdrop-blur-sm border-slate-700 hover:bg-slate-800">
                Lihat Portfolio
            </Button>
            </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-24 pt-10 border-t border-slate-800/30 pointer-events-auto">
          <p className="text-sm text-slate-500 mb-6 font-medium">TEKNOLOGI YANG KAMI GUNAKAN</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-80 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="flex items-center gap-2 text-slate-300 font-bold text-lg bg-slate-950/50 px-4 py-2 rounded-xl border border-slate-800/50 backdrop-blur-md">
              <span className="p-1.5 bg-slate-800 rounded-lg"><Zap className="h-5 w-5 text-yellow-400" /></span>
              Next.js
            </div>
            <div className="flex items-center gap-2 text-slate-300 font-bold text-lg bg-slate-950/50 px-4 py-2 rounded-xl border border-slate-800/50 backdrop-blur-md">
              <span className="p-1.5 bg-slate-800 rounded-lg"><Code className="h-5 w-5 text-blue-400" /></span>
              TypeScript
            </div>
            <div className="flex items-center gap-2 text-slate-300 font-bold text-lg bg-slate-950/50 px-4 py-2 rounded-xl border border-slate-800/50 backdrop-blur-md">
              <span className="p-1.5 bg-slate-800 rounded-lg"><Rocket className="h-5 w-5 text-emerald-400" /></span>
              Supabase
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
