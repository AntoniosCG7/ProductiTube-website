import { Button } from "@/components/ui/button";
import { Chrome, ArrowRight, Zap } from "lucide-react";
import Link from "next/link";

export function CTASection() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-gradient-to-br from-card to-card/50 border border-border rounded-3xl p-8 md:p-12 shadow-xl overflow-hidden group transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl transition-all duration-700 group-hover:bg-primary/10 group-hover:scale-150" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary/5 rounded-full blur-3xl transition-all duration-700 group-hover:bg-primary/10 group-hover:scale-150" />

            <div className="relative text-center space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium animate-bounce-subtle">
                <Zap className="h-4 w-4" />
                <span>Get started in seconds</span>
              </div>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-balance">
                Ready to Reclaim Your Focus?
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
                Join thousands of users who are taking control of their YouTube
                experience. Start watching with intention today.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground text-base px-8 py-6 h-auto group/btn"
                >
                  <Link
                    href="https://chromewebstore.google.com/detail/fldinfajgbahlbnnaimpgofhgbcmjdhp"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Chrome className="mr-2 h-5 w-5 transition-transform group-hover/btn:rotate-12" />
                    Add to Chrome - Free
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                  </Link>
                </Button>
              </div>

              <p className="text-sm text-muted-foreground pt-2">
                No signup required • Works instantly • 100% free
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
