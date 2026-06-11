import { useGetLatestAssessment, useListAssessments } from "@workspace/api-client-react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertCircle, PlusCircle, Calendar, Target, Brain, Activity } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from "recharts";
import { format } from "date-fns";

export default function Dashboard() {
  const { data: latestAssessment, isLoading: isLoadingLatest } = useGetLatestAssessment();
  const { data: assessments, isLoading: isLoadingList } = useListAssessments();

  if (isLoadingLatest || isLoadingList) {
    return (
      <div className="space-y-8 max-w-5xl mx-auto">
        <Skeleton className="h-[200px] w-full rounded-3xl" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Skeleton className="h-[400px] rounded-3xl" />
          <Skeleton className="h-[400px] rounded-3xl" />
        </div>
      </div>
    );
  }

  if (!latestAssessment) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center max-w-md mx-auto">
        <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center text-primary mb-6">
          <Brain className="w-10 h-10" />
        </div>
        <h2 className="text-3xl font-serif font-bold mb-4">Ready to reflect?</h2>
        <p className="text-muted-foreground mb-8 text-lg">
          You haven't taken the parasocial attachment assessment yet. Discover your digital attachment style.
        </p>
        <Link href="/assessment">
          <Button size="lg" className="rounded-full px-8 h-14 text-base shadow-lg shadow-primary/20">
            Start Assessment
          </Button>
        </Link>
      </div>
    );
  }

  const chartData = [
    { subject: "Affective", A: latestAssessment.affectiveScore, fullMark: 30 },
    { subject: "Cognitive", A: latestAssessment.cognitiveScore, fullMark: 30 },
    { subject: "Behavioral", A: latestAssessment.behaviorScore, fullMark: 30 },
  ];

  const renderLevelInfo = (level: string) => {
    switch (level) {
      case "healthy_admiration":
        return { label: "Healthy Admiration", color: "text-green-500", bg: "bg-green-500/10", desc: "You maintain a clear boundary. The figure brings joy without compromising your real life." };
      case "moderate_attachment":
        return { label: "Moderate Attachment", color: "text-blue-500", bg: "bg-blue-500/10", desc: "A strong connection that sometimes influences your mood, but generally remains manageable." };
      case "strong_attachment":
        return { label: "Strong Attachment", color: "text-orange-500", bg: "bg-orange-500/10", desc: "The figure occupies a significant part of your mental space. Consider taking deliberate breaks." };
      case "high_dependency":
        return { label: "High Dependency", color: "text-destructive", bg: "bg-destructive/10", desc: "The relationship might be negatively impacting your daily life. It's highly recommended to step back and reflect." };
      default:
        return { label: "Unknown", color: "text-muted", bg: "bg-muted/10", desc: "" };
    }
  };

  const levelInfo = renderLevelInfo(latestAssessment.attachmentLevel);
  const normalizedScore = Math.round((latestAssessment.totalScore / 90) * 100);

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-serif font-bold tracking-tight mb-2">Your Dashboard</h1>
          <p className="text-muted-foreground">
            Analysis for your connection with <span className="font-semibold text-foreground">{latestAssessment.figureName}</span>
          </p>
        </div>
        <Link href="/assessment">
          <Button variant="outline" className="rounded-full">
            <PlusCircle className="w-4 h-4 mr-2" /> New Assessment
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="col-span-1 md:col-span-2 border-none shadow-sm bg-primary text-primary-foreground overflow-hidden relative">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Activity className="w-48 h-48" />
          </div>
          <CardHeader>
            <CardTitle className="text-primary-foreground/80 font-medium">Digital Attachment Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-4 mb-4">
              <span className="text-7xl font-bold tracking-tighter">{normalizedScore}</span>
              <span className="text-xl pb-2 text-primary-foreground/80">/ 100</span>
            </div>
            <div className={`inline-flex px-3 py-1 rounded-full text-sm font-semibold bg-white/20 backdrop-blur`}>
              {levelInfo.label}
            </div>
            <p className="mt-4 text-primary-foreground/90 leading-relaxed max-w-md">
              {levelInfo.desc}
            </p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-card">
          <CardHeader>
            <CardTitle>Next Steps</CardTitle>
            <CardDescription>Suggested actions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Link href="/journal" className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted transition-colors group border border-transparent hover:border-border/50">
              <div className="p-2 rounded-lg bg-secondary/20 text-secondary-foreground">
                <Brain className="w-5 h-5" />
              </div>
              <div>
                <div className="font-medium text-sm group-hover:text-primary transition-colors">Journaling</div>
                <div className="text-xs text-muted-foreground">Reflect on your feelings</div>
              </div>
            </Link>
            <Link href="/challenge" className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted transition-colors group border border-transparent hover:border-border/50">
              <div className="p-2 rounded-lg bg-accent/30 text-accent-foreground">
                <Target className="w-5 h-5" />
              </div>
              <div>
                <div className="font-medium text-sm group-hover:text-primary transition-colors">7-Day Reality Check</div>
                <div className="text-xs text-muted-foreground">Build healthy habits</div>
              </div>
            </Link>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="border-none shadow-sm bg-card">
          <CardHeader>
            <CardTitle>Dimension Breakdown</CardTitle>
            <CardDescription>Where your attachment is concentrated</CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
                <PolarGrid stroke="hsl(var(--border))" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 30]} tick={false} axisLine={false} />
                <Radar
                  name="Score"
                  dataKey="A"
                  stroke="hsl(var(--primary))"
                  fill="hsl(var(--primary))"
                  fillOpacity={0.3}
                />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-card">
          <CardHeader>
            <CardTitle>History</CardTitle>
            <CardDescription>Your past assessments</CardDescription>
          </CardHeader>
          <CardContent>
            {assessments && assessments.length > 0 ? (
              <div className="space-y-4">
                {assessments.slice(0, 5).map((assessment) => (
                  <div key={assessment.id} className="flex items-center justify-between p-4 rounded-2xl border border-border/50 hover:bg-muted/50 transition-colors">
                    <div>
                      <div className="font-medium text-sm">{assessment.figureName}</div>
                      <div className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                        <Calendar className="w-3 h-3" />
                        {format(new Date(assessment.createdAt), "MMM d, yyyy")}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-lg">{Math.round((assessment.totalScore / 90) * 100)}</div>
                      <div className="text-xs text-muted-foreground">Score</div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center text-muted-foreground py-8">
                No previous history.
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
