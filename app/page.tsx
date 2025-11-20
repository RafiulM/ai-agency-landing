import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { Pricing } from "@/components/Pricing";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 selection:bg-primary selection:text-white">
      <Navbar />
      <Hero />
      <Features />
      <Pricing />
      
      {/* CTA Section */}
      <section id="contact" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5"></div>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
        
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Siap Mewujudkan Ide Anda?
          </h2>
          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto">
            Jangan biarkan ide brilian Anda hanya menjadi angan-angan. Mari diskusikan bagaimana kami bisa membantu Anda membangunnya dalam hitungan hari.
          </p>
          <button className="bg-white text-slate-950 hover:bg-slate-200 font-bold py-4 px-8 rounded-full text-lg transition-all transform hover:scale-105 shadow-2xl shadow-white/10">
            Jadwalkan Konsultasi Gratis
          </button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
