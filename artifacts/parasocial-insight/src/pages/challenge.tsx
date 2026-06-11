import { useGetChallengeProgress, useCompleteChallengeDay, getGetChallengeProgressQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { CheckCircle2, Circle, Target, Lock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const CHALLENGE_DAYS = [
  { day: 1, title: "The 24-Hour Detox", desc: "Do not check their social media accounts or search their name for a full 24 hours." },
  { day: 2, title: "Notification Cleanup", desc: "Turn off push notifications for their accounts, fan accounts, and related keywords." },
  { day: 3, title: "Real-Life Reconnect", desc: "Spend at least one hour fully engaged with a real-life friend or family member without checking your phone." },
  { day: 4, title: "Content Audit", desc: "Unfollow 5 fan accounts that routinely cause you stress, anxiety, or FOMO." },
  { day: 5, title: "Financial Check", desc: "Review how much money you've spent on this figure in the last 6 months. Just look at the number objectively." },
  { day: 6, title: "Hobby Reinstatement", desc: "Spend 45 minutes on a hobby or interest that has absolutely nothing to do with them." },
  { day: 7, title: "The Boundary Promise", desc: "Write down 3 concrete boundaries you will set regarding your fan activities moving forward." },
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
        toast({ title: `Day ${day} completed! Great job.` });
      },
      onError: () => {
        toast({ title: "Failed to update progress.", variant: "destructive" });
      }
    });
  };

  const progressPercent = (completedDays.length / 7) * 100;

  return (
    <div className="max-w-3xl mx-auto space-y-10">
      <div className="text-center space-y-4">
        <div className="w-16 h-16 bg-accent/20 text-accent-foreground rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Target className="w-8 h-8" />
        </div>
        <h1 className="text-4xl font-serif font-bold tracking-tight">7-Day Reality Check</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          A week-long guided challenge designed to help you gently pull back, re-center yourself, and build healthier digital boundaries.
        </p>
      </div>

      <Card className="border-none shadow-md bg-card/80 backdrop-blur">
        <CardContent className="p-6 md:p-8">
          <div className="flex justify-between items-end mb-4">
            <div>
              <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-1">Your Progress</div>
              <div className="text-3xl font-bold font-serif">{completedDays.length} <span className="text-xl text-muted-foreground">/ 7 Days</span></div>
            </div>
            <div className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
              {Math.round(progressPercent)}% Complete
            </div>
          </div>
          <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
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
              className={`border transition-all ${
                isCompleted 
                  ? "bg-secondary/5 border-secondary/20 shadow-none" 
                  : isAvailable 
                    ? "bg-card border-border shadow-sm hover:border-primary/30" 
                    : "bg-muted/30 border-transparent opacity-70 shadow-none"
              }`}
            >
              <CardContent className="p-5 md:p-6 flex items-center gap-4 md:gap-6">
                <div className="flex-shrink-0">
                  {isCompleted ? (
                    <CheckCircle2 className="w-8 h-8 text-secondary" />
                  ) : isLocked ? (
                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                      <Lock className="w-4 h-4 text-muted-foreground" />
                    </div>
                  ) : (
                    <Circle className="w-8 h-8 text-muted-foreground" />
                  )}
                </div>
                
                <div className="flex-grow">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Day {task.day}</span>
                    {isAvailable && !isCompleted && task.day === nextAvailableDay && (
                      <span className="text-[10px] font-bold bg-primary/10 text-primary px-2 py-0.5 rounded-full">Today's Task</span>
                    )}
                  </div>
                  <h3 className={`text-lg font-serif font-bold ${isCompleted ? 'text-foreground/70' : 'text-foreground'}`}>
                    {task.title}
                  </h3>
                  <p className={`text-sm mt-1 leading-relaxed ${isCompleted ? 'text-muted-foreground/70' : 'text-muted-foreground'}`}>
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
                      Mark Complete
                    </Button>
                  )}
                  {isCompleted && (
                    <span className="text-sm font-medium text-secondary">Done</span>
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
                    Mark Complete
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
