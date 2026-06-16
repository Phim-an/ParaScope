import { motion } from "framer-motion";
import { User } from "lucide-react";

export default function About() {
  return (
    <div className="max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-4xl md:text-5xl font-serif font-bold tracking-tight mb-6 text-[#004a77] text-left">
          Memahami Hubungan Parasosial
        </h2>
        
        <p className="font-sans text-muted-foreground text-lg mb-10 text-left">
          Hubungan parasosial adalah hubungan satu arah ketika seseorang merasa dekat dengan idola, kreator, atau figur publik tertentu, meskipun mereka sebenarnya tidak mengenal kita secara pribadi. Hubungan ini bisa membuat kita menghabiskan waktu, perhatian, dan perasaan untuk mengikuti mereka.
        </p>

        <div className="bg-white border border-gray-100 rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.03)] p-8 mb-16">
          <h3 className="text-2xl font-serif font-bold mb-4 text-[#004a77]">
            Mengapa Hal Ini Penting Saat Ini?
          </h3>
          <p className="font-sans text-muted-foreground leading-relaxed">
            Di era media sosial, kita bisa melihat kehidupan idola atau kreator favorit hampir setiap hari melalui unggahan, siaran langsung, atau konten di balik layar. Hal ini membuat mereka terasa lebih dekat, seolah-olah seperti teman sendiri. Kita jadi tahu keseharian mereka, kebiasaan mereka, bahkan ikut merasakan saat mereka senang atau sedih. Karena itu, wajar jika kita merasa memiliki kedekatan dengan mereka.
          </p>
        </div>

        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 text-[#004a77] text-left">
          Empat Dimensi
        </h2>
        <p className="font-sans text-lg text-muted-foreground mb-8">
          Untuk memahami seberapa besar keterikatan parasosial seseorang, kami melihat empat aspek yang sering muncul dalam hubungan dengan idola, kreator, atau figur favorit:
        </p>

        <div className="grid gap-4 mb-16">
          <div className="p-6 rounded-2xl bg-[#EBF4FF]">
            <h4 className="text-xl font-bold font-serif mb-2 text-[#004a77]"><em className="italic">Interest</em> (Ketertarikan)</h4>
            <p className="font-sans text-[#004a77]/80 leading-relaxed">
              Dimensi ini menggambarkan seberapa besar ketertarikanmu terhadap idola atau kreator favorit, termasuk ketertarikan pada konten, karya, dan berbagai hal yang mereka lakukan.
            </p>
          </div>
          
          <div className="p-6 rounded-2xl bg-[#FFFBEB]">
            <h4 className="text-xl font-bold font-serif mb-2 text-[#92400E]"><em className="italic">Knowledge</em> (Pengetahuan)</h4>
            <p className="font-sans text-[#92400E]/80 leading-relaxed">
              Dimensi ini menunjukkan seberapa besar keinginanmu untuk mengetahui berbagai hal tentang idola favorit, mulai dari aktivitas sehari-hari, minat, hingga informasi terbaru mengenai mereka.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#F5F3FF]">
            <h4 className="text-xl font-bold font-serif mb-2 text-[#4C1D95]"><em className="italic">Identification</em> (Keterhubungan)</h4>
            <p className="font-sans text-[#4C1D95]/80 leading-relaxed">
              Dimensi ini menunjukkan seberapa jauh kamu merasa memiliki kesamaan atau merasa lebih terhubung secara pribadi dengan idola favoritmu, baik dari cara berpikir, kepribadian, maupun pengalaman tertentu.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#ECFDF5]">
            <h4 className="text-xl font-bold font-serif mb-2 text-[#065F46]"><em className="italic">Interaction</em> (Keterlibatan)</h4>
            <p className="font-sans text-[#065F46]/80 leading-relaxed">
              Dimensi ini menggambarkan seberapa kuat perasaan kedekatan sosial yang kamu rasakan, misalnya ketika idola favorit terasa seperti teman atau seseorang yang dekat denganmu.
            </p>
          </div>
        </div>

        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 text-[#004a77] text-left">
          Apakah hubungan seperti ini selalu buruk?
        </h2>
        <div className="space-y-4 font-sans text-muted-foreground leading-relaxed text-lg pb-12">
          <p>
            <strong className="text-foreground">Tidak.</strong> Menyukai idola atau kreator favorit dan merasa dekat dengan mereka adalah hal yang wajar. Hubungan parasosial bisa memberikan rasa nyaman, inspirasi, kebahagiaan, bahkan membuatmu merasa menjadi bagian dari sebuah komunitas. Namun, hubungan ini bisa menjadi masalah jika mulai membuatmu terlalu bergantung, mengabaikan hubungan di dunia nyata, melupakan tanggung jawab, atau memengaruhi kondisi emosimu
          </p>
          <p>
            ParaScope hadir untuk membantumu memahami seberapa besar keterikatanmu dengan idola atau figur favorit. Dengan mengenali posisimu, kamu tetap bisa menikmati dunia fandom dengan lebih sadar dan sehat, tanpa kehilangan dirimu sendiri di tengah prosesnya.
          </p>
        </div>

        {/* Team Section */}
        <div className="mt-16 mb-24 w-full">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-12 text-[#004a77] text-center">
            Tim di Balik ParaScope
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {[
              { name: "Annisa Arnindah Jamal", role: "Founder" },
              { name: "Alifah Nurzalsabilah", role: "UI/UX Engineer" },
              { name: "Wa Ode Ida Triana", role: "UI/UX Designer" },
              { name: "Serly Dwi Lestari", role: "UI/UX Designer" },
              { name: "Nur Izah Wahid", role: "UI/UX Designer" }
            ].map((member, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col items-center hover:shadow-md transition-shadow">
                <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                  <User className="w-8 h-8 text-gray-400" />
                </div>
                <h4 className="font-sans font-semibold text-gray-800 text-center leading-tight">{member.name}</h4>
                <p className="font-sans text-sm text-gray-500 text-center mt-1">{member.role}</p>
              </div>
            ))}
          </div>
        </div>

      </motion.div>
    </div>
  );
}
