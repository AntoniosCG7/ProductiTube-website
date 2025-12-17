import { Button } from "@/components/ui/button";
import { Chrome, Sparkles, Check } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background">
      <div
        className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5 animate-pulse"
        style={{ animationDuration: "4s" }}
      />

      <div className="container mx-auto px-4 py-20 md:py-32 relative">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium animate-fade-in-up">
                <Sparkles className="h-4 w-4" />
                <span>Free Chrome Extension</span>
              </div>
              <h1
                className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance animate-fade-in-up"
                style={{ animationDelay: "100ms" }}
              >
                Your YouTube,{" "}
                <span className="block text-primary">Your Rules</span>
              </h1>
              <p
                className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl text-pretty animate-fade-in-up"
                style={{ animationDelay: "200ms" }}
              >
                Take control of your YouTube experience. Set smart limits, block
                distractions, and stay focused.
              </p>
            </div>

            <div
              className="flex flex-col sm:flex-row gap-4 items-start sm:items-center animate-fade-in-up"
              style={{ animationDelay: "300ms" }}
            >
              <Button
                asChild
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground text-base px-8 py-6 h-auto group"
              >
                <Link
                  href="https://chromewebstore.google.com/detail/fldinfajgbahlbnnaimpgofhgbcmjdhp"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Chrome className="mr-2 h-5 w-5 transition-transform group-hover:rotate-12" />
                  Add to Chrome
                </Link>
              </Button>
              <div className="flex flex-col gap-1 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  <span>Free Forever</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-primary" />
                  <span>No Account Required</span>
                </div>
              </div>
            </div>
          </div>

          <div
            className="relative lg:h-[500px] flex items-center justify-center animate-fade-in-up"
            style={{ animationDelay: "400ms" }}
          >
            <div className="relative w-full max-w-md group">
              <div className="absolute inset-0 bg-primary/10 rounded-3xl blur-3xl transition-all duration-500 group-hover:bg-primary/20 group-hover:scale-105"></div>
              <div className="relative bg-card border border-border rounded-2xl shadow-2xl p-8 transition-all duration-300 hover:shadow-primary/10 hover:-translate-y-1">
                <div className="space-y-6">
                  <div className="flex items-center justify-between pb-4 border-b border-border">
                    <div className="flex items-center gap-2">
                      <Image
                        src="/icon128.png"
                        alt="ProductiTube"
                        width={24}
                        height={24}
                        className="rounded"
                      />
                      <h3 className="font-semibold text-lg">ProductiTube</h3>
                    </div>
                    <div className="h-3 w-3 bg-primary rounded-full animate-pulse"></div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        Daily Time Limit
                      </span>
                      <span className="font-mono text-sm font-semibold">
                        2h 30m
                      </span>
                    </div>
                    <div className="space-y-2">
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-primary w-3/5 rounded-full animate-progress-fill"></div>
                      </div>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span>1h 30m used</span>
                        <span>1h left</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 pt-2">
                    <div className="text-xs font-medium text-muted-foreground">
                      Active Controls
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-muted rounded-lg p-3 transition-all duration-200 hover:bg-primary/10 hover:scale-[1.02] cursor-default">
                        <div className="text-xs font-medium">Home Feed</div>
                        <div className="text-[10px] text-primary mt-1 font-medium">
                          Hidden
                        </div>
                      </div>
                      <div className="bg-muted rounded-lg p-3 transition-all duration-200 hover:bg-primary/10 hover:scale-[1.02] cursor-default">
                        <div className="text-xs font-medium">Shorts</div>
                        <div className="text-[10px] text-primary mt-1 font-medium">
                          Hidden
                        </div>
                      </div>
                      <div className="bg-muted rounded-lg p-3 transition-all duration-200 hover:bg-primary/10 hover:scale-[1.02] cursor-default">
                        <div className="text-xs font-medium">Autoplay</div>
                        <div className="text-[10px] text-primary mt-1 font-medium">
                          Disabled
                        </div>
                      </div>
                      <div className="bg-muted rounded-lg p-3 transition-all duration-200 hover:bg-primary/10 hover:scale-[1.02] cursor-default">
                        <div className="text-xs font-medium">
                          Recommendations
                        </div>
                        <div className="text-[10px] text-primary mt-1 font-medium">
                          Hidden
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
