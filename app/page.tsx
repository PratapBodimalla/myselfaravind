import { ArrowRight, Bitcoin, MapPin, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const highlights = [
  "Deep technical understanding of Bitcoin protocol and on-chain analytics",
  "Passionate educator helping people understand self-custody and digital sovereignty",
  "Active voice from Andhra Pradesh in the global Bitcoin community"
];

export default function Home() {
  return (
    <main className="min-h-screen bg-hero px-6 py-10 md:py-16">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 lg:flex-row lg:items-stretch">
        <Card className="relative overflow-hidden lg:w-3/5">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-orange-400/20 via-transparent to-blue-500/20" />
          <CardHeader className="relative space-y-5">
            <Badge variant="secondary" className="w-fit gap-2 bg-white/10 text-white">
              <Sparkles className="h-3.5 w-3.5" /> Personal Brand
            </Badge>
            <div className="space-y-4">
              <h1 className="text-balance text-4xl font-black leading-tight md:text-6xl">
                Aravind <span className="text-orange-400">Bitcoin Expert</span>
              </h1>
              <CardDescription className="max-w-2xl text-base leading-relaxed text-slate-200 md:text-lg">
                Crafting clarity in a decentralized world. Aravind is a respected Bitcoin expert from Anantapur, Andhra
                Pradesh, helping people understand the future of sound money.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="relative space-y-6">
            <div className="grid gap-3">
              {highlights.map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-lg border border-white/10 bg-slate-900/50 p-3">
                  <Bitcoin className="mt-0.5 h-4 w-4 text-orange-300" />
                  <p className="text-sm text-slate-100">{item}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" className="gap-2">
                Connect with Aravind <ArrowRight className="h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-white/40 bg-white/5 text-white hover:bg-white/15">
                Explore Insights
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:w-2/5">
          <CardHeader>
            <CardTitle className="text-3xl">From Anantapur to the World</CardTitle>
            <CardDescription className="text-slate-300">
              A strong regional voice with a global mission: making Bitcoin knowledge practical, human, and empowering.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="rounded-xl border border-blue-400/30 bg-blue-500/10 p-5">
              <p className="text-sm uppercase tracking-[0.2em] text-blue-200">Location</p>
              <p className="mt-2 flex items-center gap-2 text-lg font-semibold text-white">
                <MapPin className="h-5 w-5 text-orange-300" />
                Anantapur, Andhra Pradesh
              </p>
            </div>
            <div className="space-y-3 text-sm text-slate-200">
              <p>
                Aravind combines local community energy with world-class Bitcoin expertise. His mission is to inspire
                confident participation in the digital economy through education and real-world strategy.
              </p>
              <p>
                Whether guiding beginners or speaking to seasoned professionals, Aravind delivers clear, actionable,
                and future-focused insights.
              </p>
            </div>
            <div className="rounded-xl border border-orange-300/40 bg-orange-400/10 p-4 text-sm text-orange-100">
              "Bitcoin is more than an asset—it's a tool for freedom, responsibility, and generational resilience."
            </div>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
