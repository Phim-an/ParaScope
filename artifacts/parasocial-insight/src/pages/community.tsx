import { useState } from "react";
import { useListForumPosts, useCreateForumPost, useLikeForumPost, getListForumPostsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { ForumPostInputCategory } from "@workspace/api-zod";
import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MessageSquare, Heart, Clock, Plus } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { useToast } from "@/hooks/use-toast";

const CATEGORY_COLORS: Record<string, string> = {
  fandom_experience: "bg-blue-50 text-blue-600",
  mental_health: "bg-green-50 text-green-600",
  parasocial_relationship: "bg-[#EBF4FF] text-[#004a77]",
  general: "bg-gray-100 text-gray-600",
};

const CATEGORY_LABELS: Record<string, string> = {
  fandom_experience: "Pengalaman Fandom",
  mental_health: "Kesehatan Mental",
  parasocial_relationship: "Hubungan Parasosial",
  general: "Umum",
};

export default function Community() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { data: posts, isLoading } = useListForumPosts();
  const createPost = useCreateForumPost();
  const likePost = useLikeForumPost();

  const [isOpen, setIsOpen] = useState(false);
  const [newContent, setNewContent] = useState("");
  const [newCategory, setNewCategory] = useState<ForumPostInputCategory>("fandom_experience");
  const [newNickname, setNewNickname] = useState("");

  const handleSubmit = () => {
    if (!newContent.trim()) return;

    createPost.mutate({
      data: {
        category: newCategory,
        content: newContent.trim(),
        nickname: newNickname.trim() || "Anonim"
      }
    }, {
      onSuccess: () => {
        setIsOpen(false);
        setNewContent("");
        setNewNickname("");
        queryClient.invalidateQueries({ queryKey: getListForumPostsQueryKey() });
        toast({ title: "Postingan diterbitkan." });
      },
      onError: () => {
        toast({ title: "Kesalahan.", variant: "destructive" });
      }
    });
  };

  const handleLike = (id: number) => {
    likePost.mutate({ id }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListForumPostsQueryKey() });
      }
    });
  };

  return (
    <div className="max-w-5xl mx-auto font-sans">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-10">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-serif font-bold tracking-tight mb-3 text-primary">Komunitas</h1>
          <p className="text-lg text-muted-foreground">
            Ruang aman dan anonim untuk berbagi pengalaman dengan mereka yang mengerti.
          </p>
        </div>
        
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button size="lg" className="rounded-full gap-2 px-6 shadow-md">
              <Plus className="w-4 h-4" /> Postingan Baru
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px] p-6 bg-white font-sans">
            <DialogHeader className="mb-4">
              <DialogTitle className="text-2xl font-serif text-primary">Bagikan Pengalamanmu</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Kategori</label>
                <Select value={newCategory} onValueChange={(val: any) => setNewCategory(val)}>
                  <SelectTrigger className="bg-gray-50 border-gray-200">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fandom_experience">Pengalaman Fandom</SelectItem>
                    <SelectItem value="mental_health">Kesehatan Mental</SelectItem>
                    <SelectItem value="parasocial_relationship">Hubungan Parasosial</SelectItem>
                    <SelectItem value="general">Umum</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Pesan</label>
                <Textarea 
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder="Apa yang sedang kamu pikirkan?"
                  className="min-h-[150px] resize-none bg-gray-50 border-gray-200"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Nama Panggilan (Opsional)</label>
                <Input 
                  value={newNickname}
                  onChange={(e) => setNewNickname(e.target.value)}
                  placeholder="Anonim secara default"
                  className="bg-gray-50 border-gray-200"
                />
              </div>

              <Button 
                onClick={handleSubmit} 
                disabled={!newContent.trim() || createPost.isPending}
                className="w-full mt-2 rounded-full"
              >
                {createPost.isPending ? "Memuat..." : "Kirim"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1,2,3,4].map(i => <Skeleton key={i} className="h-48 rounded-3xl" />)}
        </div>
      ) : posts && posts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          {posts.map((post) => (
            <Card key={post.id} className="border border-gray-100 shadow-sm bg-white hover:shadow-md transition-shadow rounded-3xl">
              <CardHeader className="pb-3 pt-6 px-6">
                <div className="flex justify-between items-start gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 font-medium text-xs">
                      {post.nickname.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-foreground">{post.nickname}</div>
                      <div className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
                      </div>
                    </div>
                  </div>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${CATEGORY_COLORS[post.category] || CATEGORY_COLORS.general}`}>
                    {CATEGORY_LABELS[post.category] || CATEGORY_LABELS.general}
                  </span>
                </div>
              </CardHeader>
              <CardContent className="px-6 pb-4">
                <p className="text-gray-600 leading-relaxed text-sm md:text-base whitespace-pre-wrap">
                  {post.content}
                </p>
              </CardContent>
              <CardFooter className="px-6 pb-6 pt-0 flex justify-end">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => handleLike(post.id)}
                  disabled={likePost.isPending}
                  className="text-gray-400 hover:text-primary hover:bg-primary/5 gap-2 rounded-full px-4"
                >
                  <Heart className="w-4 h-4" /> {post.likes}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 px-4 border border-dashed border-gray-200 rounded-3xl bg-white">
          <MessageSquare className="w-12 h-12 mx-auto text-gray-300 mb-4" />
          <h3 className="text-xl font-serif font-bold text-primary mb-2">Belum ada postingan</h3>
          <p className="text-gray-500 max-w-sm mx-auto mb-6">Jadilah yang pertama untuk berbagi pemikiranmu.</p>
          <Button onClick={() => setIsOpen(true)} variant="outline" className="rounded-full border-gray-200">
            Mulai diskusi
          </Button>
        </div>
      )}
    </div>
  );
}
