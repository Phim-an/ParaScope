import { useListArticles } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Clock, ArrowRight } from "lucide-react";

export default function Learn() {
  const { data: articles, isLoading } = useListArticles();

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="space-y-2 mb-12">
          <Skeleton className="h-10 w-1/3" />
          <Skeleton className="h-6 w-1/2" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <Skeleton key={i} className="h-64 rounded-3xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto font-sans">
      <div className="mb-12">
        <h1 className="text-4xl font-serif font-bold tracking-tight mb-4 text-primary">Pusat Edukasi</h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Sumber daya psikoedukasi untuk membantumu memahami sains dari koneksi dan lanskap digital modern.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles?.map((article) => (
          <Link key={article.id} href={`/learn/${article.id}`}>
            <Card className="h-full border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.06)] transition-all group cursor-pointer bg-white overflow-hidden flex flex-col rounded-3xl">
              <div className="h-2 bg-primary/10 w-full group-hover:bg-primary transition-colors" />
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-medium px-2 py-1 bg-gray-100 text-gray-600 rounded-full">
                    {article.category.replace(/_/g, ' ')}
                  </span>
                </div>
                <CardTitle className="text-xl font-serif text-primary group-hover:text-primary/80 transition-colors line-clamp-2">
                  {article.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-between">
                <p className="text-sm text-gray-500 line-clamp-3 mb-6">
                  {article.summary}
                </p>
                
                <div className="flex items-center justify-between text-xs text-gray-400 font-medium mt-auto pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {article.readingTime} min
                  </div>
                  <div className="flex items-center gap-1 text-primary group-hover:text-primary/80 transition-colors">
                    Baca <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
