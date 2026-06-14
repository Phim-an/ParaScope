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
      <div className="max-w-3xl mx-auto text-center py-20 font-sans">
        <h2 className="text-2xl font-serif font-bold mb-4 text-primary">Artikel tidak ditemukan</h2>
        <Link href="/learn">
          <Button className="rounded-full">Kembali ke Pusat Edukasi</Button>
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-3xl mx-auto font-sans pb-16">
      <Link href="/learn">
        <Button variant="ghost" className="mb-8 -ml-4 text-gray-500 hover:text-primary rounded-full">
          <ArrowLeft className="w-4 h-4 mr-2" /> Kembali ke Artikel
        </Button>
      </Link>

      <div className="mb-10">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-xs font-medium px-3 py-1 bg-gray-100 text-gray-600 rounded-full">
            {article.category.replace(/_/g, ' ')}
          </span>
          <span className="text-sm text-gray-500 flex items-center gap-1 font-medium">
            <Clock className="w-4 h-4" /> {article.readingTime} min
          </span>
        </div>
        <h1 className="text-4xl md:text-5xl font-serif font-bold tracking-tight text-primary leading-tight">
          {article.title}
        </h1>
        <p className="text-xl text-gray-500 mt-6 leading-relaxed">
          {article.summary}
        </p>
      </div>

      <div className="w-full h-px bg-gray-200 mb-10" />

      <div className="prose prose-lg prose-headings:font-serif max-w-none text-gray-600 prose-p:leading-relaxed prose-a:text-primary">
        <div dangerouslySetContent={{ __html: article.content.replace(/\n/g, '<br/>') }} />
      </div>
    </article>
  );
}
