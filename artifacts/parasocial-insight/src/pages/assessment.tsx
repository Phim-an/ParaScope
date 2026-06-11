import { useState } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { useCreateAssessment } from "@workspace/api-client-react";
import { AssessmentInputFigureType } from "@workspace/api-zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const QUESTIONS = [
  // Affective
  "Saya merasa sedih ketika figur yang saya sukai mendapat kritik.",
  "Saya merasa bahagia ketika figur tersebut mencapai kesuksesan.",
  "Saya merasa cemas jika figur yang saya ikuti hiatus atau tidak aktif.",
  "Saya merasa terluka ketika ada yang menjelek-jelekkan figur tersebut.",
  "Mood saya sering terpengaruh oleh kabar terbaru tentang figur yang saya ikuti.",
  "Saya merasa kehilangan ketika figur tersebut jarang muncul di media sosial.",
  // Cognitive
  "Saya sering memikirkan kehidupan figur yang saya ikuti.",
  "Saya ingin mengetahui aktivitas mereka setiap hari.",
  "Saya merasa mengenal figur tersebut secara pribadi meskipun tidak pernah bertemu.",
  "Saya sering membayangkan percakapan atau interaksi dengan figur tersebut.",
  "Saya percaya bahwa figur tersebut akan memahami saya jika kami bertemu.",
  "Pikiran tentang figur tersebut sering muncul di tengah aktivitas sehari-hari saya.",
  // Behavioral
  "Saya menghabiskan banyak waktu untuk mengikuti aktivitas mereka di media sosial.",
  "Saya sering membeli produk karena direkomendasikan figur tersebut.",
  "Saya pernah mengabaikan tanggung jawab karena menonton atau mengikuti konten mereka.",
  "Saya aktif mendukung atau membela figur tersebut di media sosial.",
  "Saya pernah mengorbankan waktu tidur atau belajar untuk mengikuti aktivitas mereka.",
  "Saya mengikuti forum, grup, atau komunitas yang berhubungan dengan figur tersebut."
];

export default function Assessment() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const createAssessment = useCreateAssessment();

  const [step, setStep] = useState<number>(0);
  const [figureName, setFigureName] = useState("");
  const [figureType, setFigureType] = useState<AssessmentInputFigureType | "">("");
  const [answers, setAnswers] = useState<number[]>(new Array(18).fill(0));

  const handleAnswer = (index: number, value: number) => {
    const newAnswers = [...answers];
    newAnswers[index] = value;
    setAnswers(newAnswers);
  };

  const currentQuestions = () => {
    if (step === 1) return QUESTIONS.slice(0, 6);
    if (step === 2) return QUESTIONS.slice(6, 12);
    if (step === 3) return QUESTIONS.slice(12, 18);
    return [];
  };

  const getStepOffset = () => {
    if (step === 1) return 0;
    if (step === 2) return 6;
    if (step === 3) return 12;
    return 0;
  };

  const isStepComplete = () => {
    if (step === 0) return figureName.trim() !== "" && figureType !== "";
    const offset = getStepOffset();
    const currentQ = currentQuestions();
    return currentQ.every((_, idx) => answers[offset + index] !== 0);
  };

  const canProceed = () => {
    if (step === 0) return figureName.trim() !== "" && figureType !== "";
    const offset = getStepOffset();
    const currentQ = currentQuestions();
    for(let i = 0; i < currentQ.length; i++) {
        if(answers[offset + i] === 0) return false;
    }
    return true;
  };

  const handleSubmit = () => {
    createAssessment.mutate({
      data: {
        figureName,
        figureType: figureType as AssessmentInputFigureType,
        answers
      }
    }, {
      onSuccess: () => {
        setLocation("/dashboard");
      },
      onError: () => {
        toast({
          title: "Error submitting assessment",
          description: "Please try again later.",
          variant: "destructive"
        });
      }
    });
  };

  const totalSteps = 4;
  const progress = ((step) / (totalSteps - 1)) * 100;

  return (
    <div className="max-w-3xl mx-auto py-8">
      <div className="mb-8">
        <Progress value={progress} className="h-2" />
        <div className="flex justify-between mt-2 text-sm text-muted-foreground font-medium">
          <span>{step === 0 ? "Profile" : step === 1 ? "Affective" : step === 2 ? "Cognitive" : "Behavioral"}</span>
          <span>Step {step + 1} of {totalSteps}</span>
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
          {step === 0 && (
            <Card className="border-none shadow-md bg-card/50 backdrop-blur">
              <CardContent className="pt-8">
                <h2 className="text-2xl font-serif font-bold mb-2">Who are we reflecting on today?</h2>
                <p className="text-muted-foreground mb-8">
                  Enter the name of the figure you follow closely. We will use this context for the assessment.
                </p>

                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="figureName">Name of the Figure</Label>
                    <Input
                      id="figureName"
                      placeholder="e.g. BTS, Taylor Swift, IShowSpeed"
                      value={figureName}
                      onChange={(e) => setFigureName(e.target.value)}
                      className="h-12"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Type of Figure</Label>
                    <Select value={figureType} onValueChange={(val: any) => setFigureType(val)}>
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="kpop_idol">K-Pop Idol</SelectItem>
                        <SelectItem value="influencer">Influencer</SelectItem>
                        <SelectItem value="streamer">Streamer / VTuber</SelectItem>
                        <SelectItem value="celebrity">Actor / Celebrity</SelectItem>
                        <SelectItem value="content_creator">Content Creator</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {step > 0 && (
            <div className="space-y-8">
              <div className="mb-6">
                <h2 className="text-2xl font-serif font-bold mb-2">
                  {step === 1 ? "Part 1: Emotional Connection" : step === 2 ? "Part 2: Mental Occupation" : "Part 3: Behavioral Impact"}
                </h2>
                <p className="text-muted-foreground">Read each statement and select how strongly you agree with it on a scale of 1 (Sangat Tidak Setuju) to 5 (Sangat Setuju).</p>
              </div>

              {currentQuestions().map((q, idx) => {
                const globalIndex = getStepOffset() + idx;
                return (
                  <Card key={globalIndex} className="border-none shadow-sm bg-card/50 backdrop-blur">
                    <CardContent className="pt-6">
                      <p className="font-medium text-foreground mb-6 text-lg">{globalIndex + 1}. {q}</p>
                      
                      <div className="grid grid-cols-5 gap-2 md:gap-4">
                        {[1, 2, 3, 4, 5].map((val) => (
                          <button
                            key={val}
                            onClick={() => handleAnswer(globalIndex, val)}
                            className={`flex flex-col items-center justify-center p-3 rounded-2xl border-2 transition-all ${
                              answers[globalIndex] === val 
                              ? "border-primary bg-primary/10 text-primary scale-105" 
                              : "border-border/50 bg-background hover:border-primary/30 hover:bg-primary/5 text-muted-foreground"
                            }`}
                          >
                            <span className="text-xl font-bold mb-1">{val}</span>
                          </button>
                        ))}
                      </div>
                      <div className="flex justify-between mt-3 text-xs text-muted-foreground px-2">
                        <span>Sangat Tidak Setuju</span>
                        <span>Sangat Setuju</span>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="mt-8 flex justify-between items-center">
        <Button
          variant="outline"
          onClick={() => setStep(step - 1)}
          disabled={step === 0 || createAssessment.isPending}
          className="gap-2"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </Button>

        {step < totalSteps - 1 ? (
          <Button
            onClick={() => setStep(step + 1)}
            disabled={!canProceed()}
            className="gap-2 px-8"
          >
            Next <ArrowRight className="w-4 h-4" />
          </Button>
        ) : (
          <Button
            onClick={handleSubmit}
            disabled={!canProceed() || createAssessment.isPending}
            className="gap-2 px-8"
          >
            {createAssessment.isPending ? "Submitting..." : "See Results"} <CheckCircle2 className="w-4 h-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
