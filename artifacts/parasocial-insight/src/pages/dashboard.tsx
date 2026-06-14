import { useGetLatestAssessment, useListAssessments } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, Calendar, Target, Brain, Activity } from "lucide-react";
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
        <h2 className="text-3xl font-serif font-bold mb-4 text-primary">Siap untuk refleksi?</h2>
        <p className="text-muted-foreground mb-8 text-lg font-sans">
          Kamu belum mengambil asesmen keterikatan parasosial. Temukan gaya keterikatan digitalmu.
        </p>
        <Link href="/assessment">
          <Button size="lg" className="rounded-full px-8 h-14 text-base shadow-lg shadow-primary/20 font-sans">
            Mulai Asesmen
          </Button>
        </Link>
      </div>
    );
  }

  const chartData = [
    { subject: "Afektif", A: latestAssessment.affectiveScore, fullMark: 30 },
    { subject: "Kognitif", A: latestAssessment.cognitiveScore, fullMark: 30 },
    { subject: "Perilaku", A: latestAssessment.behaviorScore, fullMark: 30 },
  ];

  const renderLevelInfo = (level: string) => {
    switch (level) {
      case "healthy_admiration":
        return { label: "Kekaguman Sehat", color: "text-green-500", bg: "bg-green-500/10", desc: "Kamu memiliki batasan yang jelas. Figur ini memberikan kebahagiaan tanpa mengganggu kehidupan nyatamu." };
      case "moderate_attachment":
        return { label: "Keterikatan Sedang", color: "text-blue-500", bg: "bg-blue-500/10", desc: "Koneksi yang kuat yang terkadang memengaruhi moodmu, tetapi umumnya masih bisa dikelola." };
      case "strong_attachment":
        return { label: "Keterikatan Kuat", color: "text-orange-500", bg: "bg-orange-500/10", desc: "Figur ini menempati sebagian besar ruang mentalmu. Pertimbangkan untuk mengambil jeda sejenak." };
      case "high_dependency":
        return { label: "Ketergantungan Tinggi", color: "text-destructive", bg: "bg-destructive/10", desc: "Hubungan ini mungkin berdampak negatif pada kehidupan sehari-harimu. Sangat disarankan untuk mundur sejenak dan berefleksi." };
      default:
        return { label: "Tidak Diketahui", color: "text-muted", bg: "bg-muted/10", desc: "" };
    }
  };

  const levelInfo = renderLevelInfo(latestAssessment.attachmentLevel);
  const normalizedScore = Math.round((latestAssessment.totalScore / 90) * 100);

  return (
    <div className="max-w-5xl mx-auto space-y-8 font-sans">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-serif font-bold tracking-tight mb-2 text-primary">Dasbor Kamu</h1>
          <p className="text-muted-foreground">
            Analisis koneksimu dengan <span className="font-semibold text-foreground">{latestAssessment.figureName}</span>
          </p>
        </div>
        <Link href="/assessment">
          <Button variant="outline" className="rounded-full border-gray-200">
            <PlusCircle className="w-4 h-4 mr-2" /> Asesmen Baru
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="col-span-1 md:col-span-2 border-none shadow-sm bg-primary text-primary-foreground overflow-hidden relative rounded-3xl">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Activity className="w-48 h-48" />
          </div>
          <CardHeader>
            <CardTitle className="text-primary-foreground/80 font-medium font-sans">Skor Keterikatan Digital</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-4 mb-4">
              <span className="text-7xl font-serif font-bold tracking-tighter">{normalizedScore}</span>
              <span className="text-xl pb-2 text-primary-foreground/80 font-sans">/ 100</span>
            </div>
            <div className={`inline-flex px-3 py-1 rounded-full text-sm font-semibold bg-white/20 backdrop-blur`}>
              {levelInfo.label}
            </div>
            <p className="mt-4 text-primary-foreground/90 leading-relaxed max-w-md text-sm md:text-base">
              {levelInfo.desc}
            </p>
          </CardContent>
        </Card>

        <Card className="border border-gray-100 shadow-sm bg-white rounded-3xl">
          <CardHeader>
            <CardTitle className="font-serif text-primary">Langkah Selanjutnya</CardTitle>
            <CardDescription className="font-sans">Saran tindakan</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Link href="/journal" className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors group border border-transparent hover:border-gray-200">
              <div className="p-2 rounded-lg bg-[#EBF4FF] text-[#004a77]">
                <Brain className="w-5 h-5" />
              </div>
              <div>
                <div className="font-medium text-sm group-hover:text-primary transition-colors">Jurnal Refleksi Diri</div>
                <div className="text-xs text-muted-foreground">Refleksikan perasaanmu</div>
              </div>
            </Link>
            <Link href="/challenge" className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors group border border-transparent hover:border-gray-200">
              <div className="p-2 rounded-lg bg-[#ECFDF5] text-[#16a34a]">
                <Target className="w-5 h-5" />
              </div>
              <div>
                <div className="font-medium text-sm group-hover:text-primary transition-colors">Tantangan 7 Hari</div>
                <div className="text-xs text-muted-foreground">Bangun kebiasaan sehat</div>
              </div>
            </Link>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="border border-gray-100 shadow-sm bg-white rounded-3xl">
          <CardHeader>
            <CardTitle className="font-serif text-primary">Rincian Dimensi</CardTitle>
            <CardDescription className="font-sans">Area konsentrasi keterikatanmu</CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
                <PolarGrid stroke="hsl(var(--border))" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12, fontFamily: 'Poppins' }} />
                <PolarRadiusAxis angle={30} domain={[0, 30]} tick={false} axisLine={false} />
                <Radar
                  name="Skor"
                  dataKey="A"
                  stroke="#004a77"
                  fill="#004a77"
                  fillOpacity={0.3}
                />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border border-gray-100 shadow-sm bg-white rounded-3xl">
          <CardHeader>
            <CardTitle className="font-serif text-primary">Riwayat</CardTitle>
            <CardDescription className="font-sans">Asesmen sebelumnya</CardDescription>
          </CardHeader>
          <CardContent>
            {assessments && assessments.length > 0 ? (
              <div className="space-y-4">
                {assessments.slice(0, 5).map((assessment) => (
                  <div key={assessment.id} className="flex items-center justify-between p-4 rounded-2xl border border-gray-100 bg-gray-50 hover:bg-gray-100 transition-colors">
                    <div>
                      <div className="font-medium text-sm">{assessment.figureName}</div>
                      <div className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                        <Calendar className="w-3 h-3" />
                        {format(new Date(assessment.createdAt), "MMM d, yyyy")}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-lg text-primary">{Math.round((assessment.totalScore / 90) * 100)}</div>
                      <div className="text-xs text-muted-foreground">Skor</div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center text-muted-foreground py-8">
                Belum ada riwayat asesmen.
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
