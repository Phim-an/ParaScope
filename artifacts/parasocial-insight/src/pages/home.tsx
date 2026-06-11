import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Compass, Brain, Users, Heart } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col gap-24 pb-16">
      {/* Hero Section */}
      <section className="relative pt-12 md:pt-24 flex flex-col items-center text-center">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8"
        >
          <Brain className="w-4 h-4" />
          Understand your digital attachments
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold font-serif max-w-4xl tracking-tight text-foreground"
        >
          Examine your love with <span className="text-primary italic">curiosity</span>, not judgment.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl"
        >
          A thoughtful companion to help you understand your parasocial relationships with idols, creators, and influencers. Measure your attachment, reflect on your habits, and build a healthier digital life.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <Link href="/assessment">
            <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-base rounded-full gap-2 shadow-lg shadow-primary/20">
              Take the Assessment <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
          <Link href="/about">
            <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-base rounded-full border-border/50 bg-background/50 backdrop-blur">
              Learn More
            </Button>
          </Link>
        </motion.div>
      </section>

      {/* Features Teaser */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-card border border-card-border p-8 rounded-3xl shadow-sm relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-8 opacity-5 transition-opacity group-hover:opacity-10">
            <Compass className="w-32 h-32" />
          </div>
          <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 text-primary">
            <Compass className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-serif font-bold mb-3">Self-Discovery</h3>
          <p className="text-muted-foreground leading-relaxed">
            Take our psychological assessment to uncover your Digital Attachment Score across affective, cognitive, and behavioral dimensions.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-card border border-card-border p-8 rounded-3xl shadow-sm relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-8 opacity-5 transition-opacity group-hover:opacity-10">
            <Heart className="w-32 h-32" />
          </div>
          <div className="w-12 h-12 bg-secondary/20 rounded-2xl flex items-center justify-center mb-6 text-secondary-foreground">
            <Heart className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-serif font-bold mb-3">Mindful Reflection</h3>
          <p className="text-muted-foreground leading-relaxed">
            Use our guided journal and 7-day reality check challenge to maintain a healthy emotional distance while still supporting your favorites.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-card border border-card-border p-8 rounded-3xl shadow-sm relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-8 opacity-5 transition-opacity group-hover:opacity-10">
            <Users className="w-32 h-32" />
          </div>
          <div className="w-12 h-12 bg-accent/50 rounded-2xl flex items-center justify-center mb-6 text-accent-foreground">
            <Users className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-serif font-bold mb-3">Community</h3>
          <p className="text-muted-foreground leading-relaxed">
            Share experiences and strategies anonymously with others who understand the modern fandom experience.
          </p>
        </motion.div>
      </section>
    </div>
  );
}
