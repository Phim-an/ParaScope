import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] w-full flex flex-col items-center justify-center font-sans">
      <div className="w-20 h-20 bg-red-50 rounded-3xl flex items-center justify-center text-red-500 mb-6">
        <AlertCircle className="w-10 h-10" />
      </div>
      <h1 className="text-3xl font-serif font-bold mb-4 text-primary">Halaman Tidak Ditemukan</h1>
      <p className="text-muted-foreground mb-8 text-lg text-center max-w-md">
        Maaf, halaman yang Anda cari tidak dapat ditemukan atau telah dipindahkan.
      </p>
      <Link href="/">
        <Button size="lg" className="rounded-full px-8 h-14 text-base shadow-lg shadow-primary/20">
          Kembali ke Beranda
        </Button>
      </Link>
    </div>
  );
}
