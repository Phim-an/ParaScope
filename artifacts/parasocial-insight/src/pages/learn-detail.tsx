import { useGetArticle } from "@workspace/api-client-react";
import { useParams, Link } from "wouter";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ArticleDetail() {
  const { id } = useParams<{ id: string }>();
  const articleId = parseInt(id || "0", 10);
  
  const { data: article, isLoading, error } = useGetArticle(articleId, {
    query: {
      enabled: !!articleId,
      queryKey: ["article", articleId]
    }
  });

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <Skeleton className="h-8 w-24 mb-12" />
        <Skeleton className="h-12 w-3/4" />
        <Skeleton className="h-6 w-32" />
        <div className="space-y-4 mt-8">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="max-w-3xl mx-auto text-center py-20">
        <h2 className="text-2xl font-bold mb-4">Article not found</h2>
        <Link href="/learn">
          <Button>Back to Learn Center</Button>
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-3xl mx-auto">
      <Link href="/learn">
        <Button variant="ghost" className="mb-8 -ml-4 text-muted-foreground hover:text-foreground">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Articles
        </Button>
      </Link>

      <div className="mb-10">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-xs font-medium px-3 py-1 bg-secondary/20 text-secondary-foreground rounded-full">
            {article.category.replace(/_/g, ' ')}
          </span>
          <span className="text-sm text-muted-foreground flex items-center gap-1 font-medium">
            <Clock className="w-4 h-4" /> {article.readingTime} min read
          </span>
        </div>
        <h1 className="text-4xl md:text-5xl font-serif font-bold tracking-tight text-foreground leading-tight">
          {article.title}
        </h1>
        <p className="text-xl text-muted-foreground mt-6 leading-relaxed">
          {article.summary}
        </p>
      </div>

      <div className="w-full h-px bg-border/50 mb-10" />

      <div className="prose prose-lg dark:prose-invert prose-headings:font-serif max-w-none text-muted-foreground prose-p:leading-relaxed prose-a:text-primary">
        {/* We're simulating markdown rendering here since the backend returns plain text/html */}
        <div dangerouslySetContent={{ __html: article.content.replace(/\n/g, '<br/>') }} />
      </div>
    </article>
  );
}
