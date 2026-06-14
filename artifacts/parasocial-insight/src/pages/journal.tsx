import { useState } from "react";
import { useListJournalEntries, useCreateJournalEntry, useDeleteJournalEntry, getListJournalEntriesQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { PenTool, Trash2, Calendar } from "lucide-react";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";

const PRESET_PROMPTS = [
  "Mengapa saya menyukai figur ini?",
  "Apa manfaat yang saya dapatkan dari mengikuti mereka?",
  "Apakah hubungan ini memengaruhi aktivitas saya?"
];

export default function Journal() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { data: entries, isLoading } = useListJournalEntries();
  const createEntry = useCreateJournalEntry();
  const deleteEntry = useDeleteJournalEntry();

  const [selectedPrompt, setSelectedPrompt] = useState(PRESET_PROMPTS[0]);
  const [content, setContent] = useState("");

  const handleSubmit = () => {
    if (!content.trim()) return;

    createEntry.mutate({
      data: {
        question: selectedPrompt,
        content: content.trim()
      }
    }, {
      onSuccess: () => {
        setContent("");
        queryClient.invalidateQueries({ queryKey: getListJournalEntriesQueryKey() });
        toast({ title: "Jurnal disimpan." });
      },
      onError: () => {
        toast({ title: "Gagal menyimpan jurnal.", variant: "destructive" });
      }
    });
  };

  const handleDelete = (id: number) => {
    deleteEntry.mutate({ id }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListJournalEntriesQueryKey() });
        toast({ title: "Jurnal dihapus." });
      }
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 font-sans">
      <div>
        <h1 className="text-4xl font-serif font-bold tracking-tight mb-4 text-primary">Jurnal Refleksi Diri</h1>
        <p className="text-lg text-muted-foreground">
          Gunakan pertanyaan ini untuk mengurai perasaanmu dan mengamati pikiranmu secara objektif.
        </p>
      </div>

      <Card className="border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.03)] bg-white rounded-3xl">
        <CardContent className="p-6 md:p-8 space-y-6">
          <div className="space-y-3">
            <label className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Pilih pertanyaan</label>
            <div className="flex flex-col gap-2">
              {PRESET_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => setSelectedPrompt(prompt)}
                  className={`text-left p-4 rounded-xl border transition-all text-sm font-sans ${
                    selectedPrompt === prompt
                      ? "border-primary bg-primary/5 text-primary font-medium shadow-sm"
                      : "border-gray-100 hover:bg-gray-50 text-gray-600"
                  }`}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
             <label className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Refleksimu</label>
             <Textarea
               value={content}
               onChange={(e) => setContent(e.target.value)}
               placeholder="Mulai menulis di sini..."
               className="min-h-[200px] resize-y text-base p-4 bg-gray-50 border-gray-200 focus-visible:ring-primary/20 rounded-xl font-sans"
             />
          </div>

          <div className="flex justify-end">
            <Button
              onClick={handleSubmit}
              disabled={!content.trim() || createEntry.isPending}
              className="gap-2 px-8 rounded-full"
            >
              <PenTool className="w-4 h-4" />
              {createEntry.isPending ? "Memuat..." : "Simpan"}
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-6">
        <h2 className="text-2xl font-serif font-bold text-primary">Refleksi Sebelumnya</h2>
        
        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-40 w-full rounded-2xl" />
            <Skeleton className="h-40 w-full rounded-2xl" />
          </div>
        ) : entries && entries.length > 0 ? (
          <div className="space-y-6">
            {entries.map((entry) => (
              <Card key={entry.id} className="border border-gray-100 shadow-sm bg-white rounded-2xl overflow-hidden group">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start gap-4 mb-4">
                    <div>
                      <div className="text-xs font-medium text-muted-foreground flex items-center gap-1.5 mb-2">
                        <Calendar className="w-3.5 h-3.5" />
                        {format(new Date(entry.createdAt), "MMMM d, yyyy 'at' h:mm a")}
                      </div>
                      <h3 className="font-serif font-bold text-lg text-primary">{entry.question}</h3>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(entry.id)}
                      disabled={deleteEntry.isPending}
                      className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="text-gray-600 whitespace-pre-wrap leading-relaxed font-sans text-sm">
                    {entry.content}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 px-4 border border-dashed border-gray-200 rounded-2xl bg-gray-50">
            <PenTool className="w-8 h-8 mx-auto text-gray-300 mb-3" />
            <p className="text-gray-500 font-medium">Jurnal kamu kosong.</p>
            <p className="text-sm text-gray-400 mt-1">Mulai dengan menjawab pertanyaan di atas.</p>
          </div>
        )}
      </div>
    </div>
  );
}
