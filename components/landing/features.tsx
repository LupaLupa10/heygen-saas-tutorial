const features = [
  {
    icon: '🤖',
    title: 'AI-Powered Avatars',
    description:
      'Choose from 100+ lifelike AI avatars that speak your script with natural expressions and gestures.',
  },
  {
    icon: '🌍',
    title: 'Multi-Language Support',
    description:
      'Generate videos in 40+ languages with native-quality voice synthesis and lip-sync accuracy.',
  },
  {
    icon: '⚡',
    title: 'Lightning Fast',
    description:
      'Go from text to video in under 3 minutes. No rendering queues, no waiting. Just instant results.',
  },
  {
    icon: '🎨',
    title: 'Custom Branding',
    description:
      'Add your logo, colors, and fonts to every video with one click. Keep every video on-brand.',
  },
  {
    icon: '📊',
    title: 'Analytics Dashboard',
    description:
      'Track views, engagement, and performance for every video you publish across all channels.',
  },
  {
    icon: '🔗',
    title: 'API & Integrations',
    description:
      'Connect to your existing tools via REST API, Zapier, or native Slack and Notion integrations.',
  },
]

export default function Features() {
  return (
    <section id="features" className="py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Everything you need to scale video content
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Powerful features designed for creators, marketers, and enterprise teams.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-xl border bg-card p-6 space-y-3 hover:shadow-md hover:border-violet-200 dark:hover:border-violet-800 transition-all"
            >
              <div className="text-3xl">{feature.icon}</div>
              <h3 className="font-semibold text-lg">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
