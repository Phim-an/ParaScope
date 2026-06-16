import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Compass, Brain, Users, Heart } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col gap-24 pb-16">
      {/* Hero Section */}
      <section className="relative pt-12 md:pt-24 flex flex-col items-center text-center">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-background to-background" />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-8"
          style={{ backgroundColor: "#EBF4FF", color: "#004a77" }}
        >
          <Brain className="w-4 h-4" />
          Kenali Hubungan Digitalmu
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold font-serif max-w-4xl tracking-tight text-foreground"
        >
          Jelajahi rasa kagum dan kedekatanmu dengan lebih <em style={{ color: '#004a77' }} className="not-italic italic">sadar</em>, tanpa menghakimi
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 text-lg md:text-xl text-muted-foreground font-sans max-w-3xl"
        >
          Teman yang siap membantu kamu memahami hubungan parasosial dengan idola, kreator, atau influencer favoritmu. Cari tahu seberapa dekat keterikatanmu, refleksikan kebiasaanmu, dan bangun hubungan yang lebih sehat dengan dunia digital
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto font-sans"
        >
          <Link href="/assessment">
            <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-base rounded-full gap-2 bg-primary text-white hover:bg-primary/90">
              Mulai Asesmen <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
          <Link href="/about">
            <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-base rounded-full border border-border/50 bg-white text-foreground hover:bg-gray-50">
              Pelajari Lebih Lanjut
            </Button>
          </Link>
        </motion.div>
      </section>

      {/* Features Teaser */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto w-full">
        <Link href="/assessment">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white border border-gray-100 p-8 rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.03)] relative overflow-hidden group cursor-pointer hover:shadow-lg transition-shadow"
          >
            <div className="absolute -top-4 -right-4 p-8 opacity-5 text-[#004a77]">
              <Compass className="w-40 h-40" />
            </div>
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6 text-[#004a77]" style={{ backgroundColor: "#EBF4FF" }}>
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-serif font-bold mb-3 text-foreground">Penemuan Diri</h3>
            <p className="text-muted-foreground font-sans leading-relaxed text-sm">
              Ikuti asesmen untuk mengetahui seberapa besar keterikatanmu dengan idola atau kreator favorit. Hasilnya akan membantu kamu memahami berbagai aspek hubungan parasosialmu, mulai dari dimensi interest, knowledge, identification, dan interaction.
            </p>
          </motion.div>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white border border-gray-100 p-8 rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.03)] relative overflow-hidden group"
        >
          <div className="absolute -top-4 -right-4 p-8 opacity-5 text-[#16a34a]">
            <Heart className="w-40 h-40" />
          </div>
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6 text-[#16a34a]" style={{ backgroundColor: "#ECFDF5" }}>
            <Heart className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-serif font-bold mb-3 text-foreground">Refleksi Diri</h3>
          <p className="text-muted-foreground font-sans leading-relaxed text-sm">
            Gunakan panduan refleksi dan challenge 7 hari untuk membantu menjaga hubungan yang lebih sehat dengan idola favoritmu, tanpa kehilangan kesenangan menjadi seorang penggemar.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white border border-gray-100 p-8 rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.03)] relative overflow-hidden group"
        >
          <div className="absolute -top-4 -right-4 p-8 opacity-5 text-[#6b7280]">
            <Users className="w-40 h-40" />
          </div>
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6 text-[#6b7280]" style={{ backgroundColor: "#F3F4F6" }}>
            <Users className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-serif font-bold mb-3 text-foreground">Komunitas</h3>
          <p className="text-muted-foreground font-sans leading-relaxed text-sm">
            Bagikan pengalamanmu secara anonim dengan sesama penggemar yang memiliki pengalaman serupa denganmu
          </p>
        </motion.div>
      </section>
    </div>
  );
}
