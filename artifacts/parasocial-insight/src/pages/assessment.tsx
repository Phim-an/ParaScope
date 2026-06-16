import { useState } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { useCreateAssessment } from "@workspace/api-client-react";
import { AssessmentInputFigureType } from "@workspace/api-zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, ArrowRight, CheckCircle, ChevronDown } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const QUESTIONS = [
  // Step 2 - Interest (0-6)
  "Saya tertarik untuk melihat penampilan atau konten [IDOL]",
  "Saya suka melihat penampilan yang dibawakan oleh [IDOL]",
  "Saya tertarik pada [IDOL]",
  "Saya peduli tentang apa yang terjadi pada [IDOL]",
  "Saya harap [IDOL] mencapai impiannya",
  "Saya akan mengikuti [IDOL] dengan akun lain jika ia membuat akun di situs media sosial",
  "Saya suka melihat konten mengenai [IDOL] yang dibuat oleh pihak lain",
  // Step 3 - Knowledge (7-11)
  "Saat saya mendengar informasi mengenai [IDOL], saya akan mencari tahu lebih lanjut tentangnya",
  "Saya mencari informasi untuk mengetahui [IDOL] lebih dalam",
  "Mempelajari tentang [IDOL] penting bagi saya",
  "Saya mengetahui data pribadi kehidupan [IDOL]",
  "Jika saya melihat cerita tentang [IDOL], saya akan membacanya",
  // Step 4 - Identification (12-17)
  "Saya memiliki banyak kesamaan keyakinan dengan [IDOL]",
  "Saya memiliki banyak opini yang sama dengan [IDOL]",
  "Saya biasanya setuju dengan [IDOL]",
  "Saya biasanya membuat keputusan yang sama seperti [IDOL]",
  "Saya bisa memahami sikap [IDOL]",
  "Saya menyukai cara [IDOL] menghadapi masalah",
  // Step 5 - Interaction (18-21)
  "[IDOL] membuat saya merasa seperti teman dekatnya",
  "[IDOL] menemani saya saat melihat kontennya",
  "Saya dapat membayangkan diri sebagai teman [IDOL]",
  "[IDOL] memahami konten dan penampilan seperti apa yang saya ingin lihat"
];

const steps = [
  { step: 1, label: 'Profil', stepLabel: 'Langkah 1 dari 5', progress: 5 },
  { step: 2, label: 'Interest', stepLabel: 'Langkah 2 dari 5', progress: 20, questionRange: [0, 6], title: 'Bagian 1: Interest (Ketertarikan)', titleItalic: 'Interest' },
  { step: 3, label: 'Knowledge', stepLabel: 'Langkah 3 dari 5', progress: 40, questionRange: [7, 11], title: 'Bagian 2: Knowledge (Pengetahuan)', titleItalic: 'Knowledge' },
  { step: 4, label: 'Identification', stepLabel: 'Langkah 4 dari 5', progress: 60, questionRange: [12, 17], title: 'Bagian 3: Identification (Keterhubungan)', titleItalic: 'Identification' },
  { step: 5, label: 'Interaction', stepLabel: 'Langkah 5 dari 5', progress: 100, questionRange: [18, 21], title: 'Bagian 4: Interaction (Keterlibatan)', titleItalic: 'Interaction' },
];

export default function Assessment() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const createAssessment = useCreateAssessment();

  const [step, setStep] = useState(1);
  const [figureName, setFigureName] = useState("");
  const [figureType, setFigureType] = useState("");
  const [answers, setAnswers] = useState<number[]>(new Array(22).fill(0));

  const handleAnswer = (questionIndex: number, value: number) => {
    const newAnswers = [...answers];
    newAnswers[questionIndex] = value;
    setAnswers(newAnswers);
  };

  const currentStepData = steps.find(s => s.step === step)!;

  const canProceed = () => {
    if (step === 1) return figureName.trim() !== "" && figureType !== "";
    const [start, end] = currentStepData.questionRange!;
    for (let i = start; i <= end; i++) {
      if (answers[i] === 0) return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    try {
      await createAssessment.mutateAsync({
        data: {
          figureName,
          figureType: figureType as AssessmentInputFigureType,
          answers
        }
      });
      setLocation("/dashboard");
    } catch (error) {
      toast({
        title: "Kesalahan saat mengirim asesmen",
        description: "Silakan coba lagi nanti.",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-8 font-sans">
      <div className="mb-6">
        <div className="w-full h-2 bg-gray-200 rounded-full">
          <div className="h-2 bg-[#004a77] rounded-full transition-all duration-300" style={{ width: `${currentStepData.progress}%` }} />
        </div>
        <div className="flex justify-between mt-2">
          <span className={`text-xs text-gray-500 font-sans ${step > 1 ? "italic" : ""}`}>
            {currentStepData.label}
          </span>
          <span className="text-xs text-gray-500 font-sans">{currentStepData.stepLabel}</span>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {step === 1 ? (
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
              <h2 className="text-2xl md:text-3xl font-serif font-bold mb-2 text-[#004a77]">Siapa yang akan kita refleksikan hari ini?</h2>
              <p className="text-gray-500 mb-8 font-sans">
                Masukkan nama figur yang paling sering kamu ikuti. Kami akan menggunakan ini sebagai konteks untuk asesmen.
              </p>

              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="figureName" className="font-sans font-semibold text-sm text-gray-700">Nama Figur</Label>
                  <Input
                    id="figureName"
                    placeholder="cth. EXO, Taylor Swift, IShowSpeed"
                    value={figureName}
                    onChange={(e) => setFigureName(e.target.value)}
                    className={`h-12 rounded-xl transition-colors ${figureName ? 'bg-blue-50 border-transparent' : 'border-gray-200'}`}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="font-sans font-semibold text-sm text-gray-700">Jenis Figur</Label>
                  <div className="relative">
                    <select
                      value={figureType}
                      onChange={(e) => setFigureType(e.target.value)}
                      className={`w-full h-12 pl-4 pr-10 rounded-xl appearance-none outline-none transition-colors ${figureType ? 'bg-blue-50 border-transparent text-foreground' : 'border border-gray-200 bg-transparent text-gray-500'}`}
                    >
                      <option value="" disabled>Pilih kategori</option>
                      <option value="kpop_idol">Idol K-Pop</option>
                      <option value="influencer">Influencer</option>
                      <option value="streamer">Streamer</option>
                      <option value="celebrity">Selebriti</option>
                      <option value="content_creator">Content Creator</option>
                      <option value="other">Lainnya</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="mb-6">
                <h2 className="text-2xl md:text-3xl font-serif font-bold mb-2 text-[#004a77]">
                  Bagian {step - 1}: <em className="italic">{currentStepData.titleItalic}</em> {currentStepData.title?.replace(`Bagian ${step - 1}: ${currentStepData.titleItalic}`, '')}
                </h2>
                <p className="text-gray-500 font-sans text-sm mb-2">
                  Bacalah setiap pernyataan di bawah ini dengan seksama, kemudian pilih salah satu dari keempat pilihan jawaban yang paling menggambarkan atau mendekati kepribadian Anda dengan skala 1 (Sangat Tidak Sesuai) hingga 4 (Sangat Sesuai).
                </p>
                {step === 2 && (
                  <p className="text-gray-500 font-sans text-sm italic">
                    Catatan: <strong className="font-bold">{(figureName || '[IDOL]')}</strong> dalam pernyataan bermakna idola atau bias Anda.
                  </p>
                )}
              </div>

              {QUESTIONS.slice(currentStepData.questionRange![0], currentStepData.questionRange![1] + 1).map((q, idx) => {
                const globalIndex = currentStepData.questionRange![0] + idx;
                const formattedQuestion = q.replace(/\[IDOL\]/g, `<strong class="font-bold">${figureName || '[IDOL]'}</strong>`);
                
                return (
                  <div key={globalIndex} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-4">
                    <p className="font-sans font-medium text-gray-800 mb-4" dangerouslySetInnerHTML={{ __html: `${globalIndex + 1}. ${formattedQuestion}` }} />
                    
                    <div className="flex gap-2 mb-2">
                      {[1, 2, 3, 4].map(val => (
                        <button
                          key={val}
                          onClick={() => handleAnswer(globalIndex, val)}
                          className={`flex-1 py-3 rounded-lg border text-sm font-medium transition-colors ${
                            answers[globalIndex] === val 
                              ? 'bg-[#004a77] text-white border-[#004a77]' 
                              : 'bg-white text-gray-700 border-gray-200 hover:border-[#004a77]/50'
                          }`}
                        >
                          {val}
                        </button>
                      ))}
                    </div>
                    <div className="flex justify-between">
                      <span className="text-xs text-gray-400">Sangat Tidak Sesuai</span>
                      <span className="text-xs text-gray-400">Sangat Sesuai</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="mt-8 flex justify-between items-center font-sans">
        {step > 1 ? (
          <Button
            variant="outline"
            onClick={() => setStep(step - 1)}
            disabled={createAssessment.isPending}
            className="rounded-full border border-gray-200 bg-white text-gray-500 gap-2 h-12 px-6 hover:bg-gray-50"
          >
            <ArrowLeft className="w-4 h-4" /> Sebelumnya
          </Button>
        ) : (
          <div /> // Placeholder to keep right button on the right
        )}

        {step < 5 ? (
          <Button
            onClick={() => setStep(step + 1)}
            disabled={!canProceed()}
            className={`rounded-full gap-2 h-12 px-8 text-white ${canProceed() ? 'bg-[#004a77] hover:bg-[#004a77]/90' : 'bg-blue-300'}`}
          >
            Lanjut <ArrowRight className="w-4 h-4" />
          </Button>
        ) : (
          <Button
            onClick={handleSubmit}
            disabled={!canProceed() || createAssessment.isPending}
            className={`rounded-full gap-2 h-12 px-8 text-white ${canProceed() ? 'bg-[#004a77] hover:bg-[#004a77]/90' : 'bg-blue-300'}`}
          >
            {createAssessment.isPending ? "Memuat..." : "Kirim Asesmen"} <CheckCircle className="w-4 h-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
