import { Brain, Zap, Shield, Rocket, Code, Layout } from "lucide-react";

const features = [
  {
    title: "Development 10x Lebih Cepat",
    description: "Kami menggunakan asisten coding AI tercanggih untuk mempercepat proses pengembangan tanpa mengorbankan kualitas.",
    icon: Zap,
  },
  {
    title: "Arsitektur Modern",
    description: "Dibangun di atas stack teknologi terbaru yang menjamin performa tinggi, keamanan, dan skalabilitas aplikasi Anda.",
    icon: Layout,
  },
  {
    title: "Biaya Transparan & Efisien",
    description: "Optimasi resource dengan AI memungkinkan kami menekan biaya overhead, memberikan nilai terbaik untuk investasi Anda.",
    icon: Shield,
  },
  {
    title: "AI-First Approach",
    description: "Integrasi kapabilitas AI ke dalam produk Anda sejak hari pertama. Chatbot, analisis data, hingga otomatisasi cerdas.",
    icon: Brain,
  },
  {
    title: "Kode Bersih & Terstandarisasi",
    description: "Setiap baris kode melewati review ketat dan automated testing untuk memastikan maintenability jangka panjang.",
    icon: Code,
  },
  {
    title: "Siap Skala (Scalable)",
    description: "Infrastruktur cloud-native yang siap menangani pertumbuhan user dari ratusan hingga jutaan tanpa hambatan.",
    icon: Rocket,
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Teknologi Masa Depan untuk <span className="text-primary">Bisnis Anda</span>
          </h2>
          <p className="text-slate-400 text-lg">
            Kami menggabungkan keahlian manusia dengan kecepatan AI untuk memberikan hasil yang belum pernah ada sebelumnya.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group p-8 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-primary/50 hover:bg-slate-900 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="h-12 w-12 bg-slate-800 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-slate-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
