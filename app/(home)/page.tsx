import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="flex min-h-[80vh] flex-col items-center justify-center px-4 text-center">
      <div className="max-w-2xl w-full">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
          D2D Docs
        </h1>

        <p className="text-muted-foreground text-lg mb-8">
          Documentation for the D2D .
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg">
            <Link href="/docs">Get Started</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
