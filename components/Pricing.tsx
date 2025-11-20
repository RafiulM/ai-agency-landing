import { Button } from "@/components/ui/Button";
import { Check } from "lucide-react";

const tiers = [
  {
    name: "MVP Starter",
    price: "Rp 15jt",
    description: "Validasi ide Anda dengan cepat. Sempurna untuk startup tahap awal.",
    features: [
      "Landing Page Responsif",
      "Sistem Autentikasi User",
      "Database Setup (Supabase/Firebase)",
      "Integrasi Payment Gateway Basic",
      "Waktu Pengerjaan 2-3 Minggu",
      "1 Bulan Support",
    ],
    cta: "Pilih Paket MVP",
    popular: false,
  },
  {
    name: "Growth",
    price: "Rp 35jt",
    description: "Solusi lengkap untuk bisnis yang siap bertumbuh dan butuh fitur kompleks.",
    features: [
      "Semua fitur di MVP Starter",
      "Dashboard Admin Komprehensif",
      "Integrasi AI (OpenAI/Anthropic API)",
      "Analytics & Reporting Dashboard",
      "SEO Optimization Advanced",
      "Waktu Pengerjaan 4-6 Minggu",
      "3 Bulan Priority Support",
    ],
    cta: "Pilih Paket Growth",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Sistem skala besar dengan kebutuhan khusus dan keamanan tingkat tinggi.",
    features: [
      "Arsitektur Microservices",
      "Custom AI Model Fine-tuning",
      "SLA Jaminan Uptime",
      "Audit Keamanan & Compliance",
      "Tim Dedicated Developer",
      "Maintenance Kontrak Tahunan",
      "24/7 Support",
    ],
    cta: "Hubungi Sales",
    popular: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-slate-950 relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Investasi Cerdas untuk <span className="text-primary">Masa Depan</span>
          </h2>
          <p className="text-slate-400 text-lg">
            Pilih paket yang sesuai dengan tahap bisnis Anda. Transparan, tanpa biaya tersembunyi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {tiers.map((tier, index) => (
            <div 
              key={index}
              className={`relative flex flex-col p-8 rounded-2xl border ${
                tier.popular 
                  ? "bg-slate-900/80 border-primary ring-1 ring-primary shadow-2xl shadow-primary/10" 
                  : "bg-slate-900/40 border-slate-800 hover:border-slate-700"
              } transition-all duration-300`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-white text-xs font-bold uppercase tracking-wide rounded-full shadow-lg">
                  Paling Populer
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-xl font-bold text-white mb-2">{tier.name}</h3>
                <p className="text-slate-400 text-sm mb-6 min-h-[40px]">{tier.description}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">{tier.price}</span>
                  {tier.price !== "Custom" && <span className="text-slate-500">/project</span>}
                </div>
              </div>

              <ul className="space-y-4 mb-8 flex-1">
                {tier.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-start gap-3 text-slate-300 text-sm">
                    <Check className="h-5 w-5 text-primary shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Button 
                variant={tier.popular ? "primary" : "outline"} 
                className="w-full"
                size="lg"
              >
                {tier.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
