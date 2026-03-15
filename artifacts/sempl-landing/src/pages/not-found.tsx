import { Link } from "wouter";
import { ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background text-foreground px-4">
      <div className="text-center max-w-md">
        <ShieldAlert className="w-16 h-16 text-primary mx-auto mb-6 opacity-80" />
        <h1 className="text-4xl font-bold mb-4 font-display text-white">404</h1>
        <p className="text-xl text-white/60 mb-8">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link href="/" className="inline-block">
          <Button size="lg" glow>
            Return Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
