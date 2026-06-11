import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="max-w-3xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl md:text-5xl font-serif font-bold tracking-tight mb-6">
          Understanding Parasocial Relationships
        </h1>
        
        <div className="prose prose-lg dark:prose-invert prose-headings:font-serif prose-p:text-muted-foreground">
          <p className="lead text-xl text-foreground font-medium">
            A parasocial relationship is a one-sided connection where one person extends emotional energy, interest and time, while the other party (the persona) is completely unaware of their existence.
          </p>

          <div className="my-12 p-8 bg-card border border-border/50 rounded-3xl shadow-sm">
            <h3 className="text-2xl font-serif font-bold mt-0 mb-4 text-foreground">Why it matters today</h3>
            <p className="m-0 text-muted-foreground">
              With social media, VLive, fan calls, and behind-the-scenes content, the illusion of intimacy is stronger than ever. Creators and idols feel like our friends. We know what they eat, how they laugh, and when they are sad. It is completely natural to feel attached.
            </p>
          </div>

          <h2>The Three Dimensions</h2>
          <p>
            When we measure parasocial attachment, we look at three specific areas of your psychological experience:
          </p>

          <div className="grid gap-6 not-prose mt-8">
            <div className="p-6 bg-primary/5 border border-primary/10 rounded-2xl">
              <h4 className="text-lg font-bold font-serif text-primary mb-2">Affective (Emotional)</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                How much your mood relies on the figure. Do you feel genuine anxiety when they go on hiatus? Do you feel protective anger when they are criticized?
              </p>
            </div>
            
            <div className="p-6 bg-secondary/10 border border-secondary/20 rounded-2xl">
              <h4 className="text-lg font-bold font-serif text-secondary-foreground mb-2">Cognitive (Mental)</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                How much mental real estate they occupy. Do you frequently imagine conversations with them? Do you feel like you truly "know" them personally?
              </p>
            </div>

            <div className="p-6 bg-accent border border-accent-foreground/10 rounded-2xl">
              <h4 className="text-lg font-bold font-serif text-accent-foreground mb-2">Behavioral (Actions)</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                How this attachment changes your actions. Do you lose sleep to watch their live streams? Do you buy products just because they endorsed them? Do you neglect real-life duties for fandom activities?
              </p>
            </div>
          </div>

          <h2 className="mt-12">Is it inherently bad?</h2>
          <p>
            <strong>No.</strong> Parasocial relationships can provide comfort, inspiration, a sense of belonging, and genuine joy. They only become problematic when they cross from "Healthy Admiration" into "High Dependency" — where the one-sided relationship begins to eclipse real-life relationships, responsibilities, and emotional stability.
          </p>
          <p>
            Parasocial Insight was built to help you examine where you stand. By measuring your attachment, you can enjoy your fandoms mindfully, without losing yourself in the process.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
