import { useGetChallengeProgress, useCompleteChallengeDay, getGetChallengeProgressQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { CheckCircle2, Circle, Target, Lock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const CHALLENGE_DAYS = [
  { day: 1, title: "Hari 1", desc: "Hitung waktu yang digunakan untuk mengikuti figur favorit hari ini" },
  { day: 2, title: "Hari 2", desc: "Kurangi screen time untuk mengikuti konten mereka sebesar 15%" },
  { day: 3, title: "Hari 3", desc: "Lakukan aktivitas offline selama minimal 1 jam tanpa membuka media sosial" },
  { day: 4, title: "Hari 4", desc: "Luangkan waktu untuk berinteraksi langsung dengan teman atau keluarga" },
  { day: 5, title: "Hari 5", desc: "Tulis di jurnal tentang hal positif dalam hidupmu yang tidak berkaitan dengan figur tersebut" },
  { day: 6, title: "Hari 6", desc: "Coba aktivitas baru yang tidak berkaitan dengan fandom" },
  { day: 7, title: "Hari 7", desc: "Refleksikan perjalanan 7 hari ini — apa yang kamu pelajari tentang dirimu?" },
];

export default function Challenge() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { data: progress, isLoading } = useGetChallengeProgress();
  const completeDay = useCompleteChallengeDay();

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <Skeleton className="h-32 w-full rounded-3xl" />
        {[1,2,3,4].map(i => <Skeleton key={i} className="h-24 w-full rounded-2xl" />)}
      </div>
    );
  }

  const completedDays = progress?.completedDays || [];
  const nextAvailableDay = Math.max(1, ...completedDays.map(d => d + 1), 1);

  const handleComplete = (day: number) => {
    completeDay.mutate({ day }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetChallengeProgressQueryKey() });
        toast({ title: `Hari ${day} selesai! Kerja bagus.` });
      },
      onError: () => {
        toast({ title: "Kesalahan.", variant: "destructive" });
      }
    });
  };

  const progressPercent = (completedDays.length / 7) * 100;

  return (
    <div className="max-w-3xl mx-auto space-y-10 font-sans">
      <div className="text-center space-y-4">
        <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Target className="w-8 h-8" />
        </div>
        <h1 className="text-4xl font-serif font-bold tracking-tight text-primary">Tantangan 7 Hari</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Tantangan terpandu selama seminggu untuk membantumu membangun batasan digital yang lebih sehat.
        </p>
      </div>

      <Card className="border border-gray-100 shadow-sm bg-white rounded-3xl">
        <CardContent className="p-6 md:p-8">
          <div className="flex justify-between items-end mb-4">
            <div>
              <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-1">Progres Kamu</div>
              <div className="text-3xl font-bold font-serif">{completedDays.length} <span className="text-xl text-muted-foreground font-sans">/ 7 Hari</span></div>
            </div>
            <div className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
              {Math.round(progressPercent)}% Selesai
            </div>
          </div>
          <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary transition-all duration-1000 ease-out rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {CHALLENGE_DAYS.map((task) => {
          const isCompleted = completedDays.includes(task.day);
          const isAvailable = task.day <= nextAvailableDay;
          const isLocked = !isAvailable && !isCompleted;

          return (
            <Card 
              key={task.day} 
              className={`border transition-all rounded-2xl ${
                isCompleted 
                  ? "bg-[#FDFCF8] border-gray-200 shadow-none" 
                  : isAvailable 
                    ? "bg-white border-gray-200 shadow-sm hover:border-primary/30" 
                    : "bg-gray-50 border-transparent opacity-70 shadow-none"
              }`}
            >
              <CardContent className="p-5 md:p-6 flex items-center gap-4 md:gap-6">
                <div className="flex-shrink-0">
                  {isCompleted ? (
                    <CheckCircle2 className="w-8 h-8 text-primary" />
                  ) : isLocked ? (
                    <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
                      <Lock className="w-4 h-4 text-gray-400" />
                    </div>
                  ) : (
                    <Circle className="w-8 h-8 text-gray-300" />
                  )}
                </div>
                
                <div className="flex-grow">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{task.title}</span>
                    {isAvailable && !isCompleted && task.day === nextAvailableDay && (
                      <span className="text-[10px] font-bold bg-primary/10 text-primary px-2 py-0.5 rounded-full">Tugas Hari Ini</span>
                    )}
                  </div>
                  <p className={`text-sm mt-1 leading-relaxed font-sans ${isCompleted ? 'text-gray-500' : 'text-gray-700 font-medium'}`}>
                    {task.desc}
                  </p>
                </div>

                <div className="flex-shrink-0 hidden md:block">
                  {!isCompleted && isAvailable && (
                    <Button 
                      onClick={() => handleComplete(task.day)}
                      disabled={completeDay.isPending}
                      variant={task.day === nextAvailableDay ? "default" : "outline"}
                      className="rounded-full"
                    >
                      Selesai
                    </Button>
                  )}
                  {isCompleted && (
                    <span className="text-sm font-medium text-primary">Selesai</span>
                  )}
                </div>
              </CardContent>
              
              {/* Mobile button */}
              {!isCompleted && isAvailable && (
                <div className="px-5 pb-5 md:hidden">
                  <Button 
                    onClick={() => handleComplete(task.day)}
                    disabled={completeDay.isPending}
                    variant={task.day === nextAvailableDay ? "default" : "outline"}
                    className="w-full rounded-xl"
                  >
                    Selesai
                  </Button>
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
