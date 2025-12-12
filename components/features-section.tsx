import { Clock, EyeOff, Shield, Timer, Ban, Lock } from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: Timer,
    title: "Smart Limits",
    description:
      "Set daily time and video count limits by category. Stay in control with real-time tracking and smart notifications.",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: Ban,
    title: "Hide Distractions",
    description:
      "Remove home feed, shorts, recommendations, and more. Customize what you see to match your focus goals.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Lock,
    title: "Privacy First",
    description:
      "No tracking, no data collection. Everything stays local on your device. Your privacy matters.",
    color: "from-green-500 to-emerald-500",
  },
];

export function FeaturesSection() {
  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance animate-fade-in-up">
            Everything you need to stay focused
          </h2>
          <p
            className="text-lg text-muted-foreground text-pretty animate-fade-in-up"
            style={{ animationDelay: "100ms" }}
          >
            Powerful features designed to help you reclaim your time and
            attention on YouTube
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <Card
              key={feature.title}
              className="p-8 bg-card border-border group cursor-default transition-all duration-300 hover:shadow-xl hover:-translate-y-2 hover:border-primary/20 animate-fade-in-up"
              style={{ animationDelay: `${200 + index * 100}ms` }}
            >
              <div className="space-y-4">
                <div
                  className={`h-12 w-12 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:shadow-lg`}
                >
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold transition-colors duration-200 group-hover:text-primary">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-pretty">
                  {feature.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
