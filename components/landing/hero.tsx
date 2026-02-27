import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-violet-50 via-background to-blue-50 dark:from-violet-950/20 dark:via-background dark:to-blue-950/20" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-violet-100/40 via-transparent to-transparent dark:from-violet-900/10" />

      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          {/* Left: text */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border bg-background px-4 py-1.5 text-xs text-muted-foreground shadow-sm">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-green-500" />
              Now with 100+ AI avatars — try it free
            </div>
            <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
              Create stunning videos with{' '}
              <span className="bg-gradient-to-r from-violet-600 to-blue-600 bg-clip-text text-transparent">
                AI avatars
              </span>
            </h1>
            <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
              Transform text into professional videos in minutes. No filming, no editing — just type
              and let our AI do the work.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                size="lg"
                className="bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-700 hover:to-blue-700 shadow-lg shadow-violet-200 dark:shadow-violet-900/30"
                asChild
              >
                <Link href="/signup">Start for free</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="#features">See how it works</Link>
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              No credit card required · Free plan available · 5 videos/month
            </p>
          </div>

          {/* Right: graphic */}
          <div className="relative flex items-center justify-center">
            <div className="relative h-80 w-full max-w-md overflow-hidden rounded-2xl bg-gradient-to-br from-violet-100 to-blue-100 dark:from-violet-900/30 dark:to-blue-900/30 shadow-2xl ring-1 ring-black/5">
              {/* Fake video player UI */}
              <div className="absolute inset-0 flex flex-col p-6">
                <div className="flex items-center gap-1.5 mb-4">
                  <div className="h-2.5 w-2.5 rounded-full bg-red-400" />
                  <div className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                  <div className="h-2.5 w-2.5 rounded-full bg-green-400" />
                </div>
                <div className="flex-1 flex flex-col items-center justify-center gap-5">
                  <div className="h-24 w-24 rounded-full bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center text-white text-4xl shadow-lg">
                    🎬
                  </div>
                  <div className="w-full space-y-2">
                    <div className="h-2.5 rounded-full bg-white/70 dark:bg-white/20 w-3/4 mx-auto" />
                    <div className="h-2.5 rounded-full bg-white/50 dark:bg-white/15 w-1/2 mx-auto" />
                  </div>
                  <div className="flex gap-2">
                    <div className="flex items-center justify-center h-9 px-5 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 text-white text-xs font-medium">
                      Generate
                    </div>
                    <div className="flex items-center justify-center h-9 px-4 rounded-full bg-white/60 dark:bg-white/20 text-xs text-foreground/70 font-medium">
                      Preview
                    </div>
                  </div>
                </div>
              </div>
              {/* Decorative blobs */}
              <div className="absolute -top-6 -right-6 h-28 w-28 rounded-full bg-violet-400/30 blur-2xl" />
              <div className="absolute -bottom-6 -left-6 h-36 w-36 rounded-full bg-blue-400/30 blur-2xl" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 rounded-xl border bg-background px-4 py-2 shadow-lg text-xs font-medium">
              ✨ Generated in 2m 34s
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
