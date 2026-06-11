import { useListArticles } from "@workspace/api-client-react";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { BookOpen, Clock, ArrowRight } from "lucide-react";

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
    <div className="max-w-5xl mx-auto">
      <div className="mb-12">
        <h1 className="text-4xl font-serif font-bold tracking-tight mb-4 text-foreground">Learn Center</h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Psychoeducation resources to help you understand the science of connection and the modern digital landscape.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles?.map((article) => (
          <Link key={article.id} href={`/learn/${article.id}`}>
            <Card className="h-full border-none shadow-sm hover:shadow-md transition-all group cursor-pointer bg-card overflow-hidden flex flex-col">
              <div className="h-2 bg-primary/20 w-full group-hover:bg-primary transition-colors" />
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-medium px-2 py-1 bg-secondary/20 text-secondary-foreground rounded-full">
                    {article.category.replace(/_/g, ' ')}
                  </span>
                </div>
                <CardTitle className="text-xl font-serif group-hover:text-primary transition-colors line-clamp-2">
                  {article.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col justify-between">
                <p className="text-sm text-muted-foreground line-clamp-3 mb-6">
                  {article.summary}
                </p>
                
                <div className="flex items-center justify-between text-xs text-muted-foreground font-medium mt-auto pt-4 border-t border-border/50">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {article.readingTime} min read
                  </div>
                  <div className="flex items-center gap-1 group-hover:text-primary transition-colors">
                    Read <ArrowRight className="w-3.5 h-3.5" />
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
