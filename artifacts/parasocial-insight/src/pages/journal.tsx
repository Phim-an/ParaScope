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
  "What triggered my strongest emotional reaction regarding them today, and why?",
  "If they suddenly stopped posting forever, how would my life genuinely change?",
  "What need in my real life does following them fulfill right now?"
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
        toast({ title: "Journal entry saved." });
      },
      onError: () => {
        toast({ title: "Failed to save entry.", variant: "destructive" });
      }
    });
  };

  const handleDelete = (id: number) => {
    deleteEntry.mutate({ id }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListJournalEntriesQueryKey() });
        toast({ title: "Entry deleted." });
      }
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <div>
        <h1 className="text-4xl font-serif font-bold tracking-tight mb-4">Self-Reflection Journal</h1>
        <p className="text-lg text-muted-foreground">
          Writing grounds us. Use these prompts to untangle your feelings and observe your thoughts objectively.
        </p>
      </div>

      <Card className="border-none shadow-md bg-card">
        <CardContent className="p-6 md:p-8 space-y-6">
          <div className="space-y-3">
            <label className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Choose a prompt</label>
            <div className="flex flex-col gap-2">
              {PRESET_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => setSelectedPrompt(prompt)}
                  className={`text-left p-4 rounded-xl border transition-all text-sm ${
                    selectedPrompt === prompt
                      ? "border-primary bg-primary/5 text-primary font-medium shadow-sm"
                      : "border-border/50 hover:bg-muted text-muted-foreground"
                  }`}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
             <label className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Your reflection</label>
             <Textarea
               value={content}
               onChange={(e) => setContent(e.target.value)}
               placeholder="Start writing here..."
               className="min-h-[200px] resize-y text-base p-4 bg-background border-border/50 focus-visible:ring-primary/20 rounded-xl"
             />
          </div>

          <div className="flex justify-end">
            <Button
              onClick={handleSubmit}
              disabled={!content.trim() || createEntry.isPending}
              className="gap-2 px-8 rounded-full"
            >
              <PenTool className="w-4 h-4" />
              {createEntry.isPending ? "Saving..." : "Save Entry"}
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-6">
        <h2 className="text-2xl font-serif font-bold">Past Reflections</h2>
        
        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-40 w-full rounded-2xl" />
            <Skeleton className="h-40 w-full rounded-2xl" />
          </div>
        ) : entries && entries.length > 0 ? (
          <div className="space-y-6">
            {entries.map((entry) => (
              <Card key={entry.id} className="border-none shadow-sm bg-card/50 overflow-hidden group">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start gap-4 mb-4">
                    <div>
                      <div className="text-xs font-medium text-muted-foreground flex items-center gap-1.5 mb-2">
                        <Calendar className="w-3.5 h-3.5" />
                        {format(new Date(entry.createdAt), "MMMM d, yyyy 'at' h:mm a")}
                      </div>
                      <h3 className="font-serif font-bold text-lg text-foreground">{entry.question}</h3>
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
                  <div className="text-muted-foreground whitespace-pre-wrap leading-relaxed">
                    {entry.content}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 px-4 border border-dashed border-border/50 rounded-2xl bg-muted/20">
            <PenTool className="w-8 h-8 mx-auto text-muted-foreground/50 mb-3" />
            <p className="text-muted-foreground font-medium">Your journal is empty.</p>
            <p className="text-sm text-muted-foreground mt-1">Start by responding to a prompt above.</p>
          </div>
        )}
      </div>
    </div>
  );
}
