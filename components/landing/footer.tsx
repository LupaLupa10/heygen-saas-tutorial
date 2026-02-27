import Link from 'next/link'

const links: Record<string, string[]> = {
  Product: ['Features', 'Pricing', 'Changelog', 'Roadmap'],
  Company: ['About', 'Blog', 'Careers', 'Press'],
  Resources: ['Documentation', 'API Reference', 'Community', 'Templates'],
  Legal: ['Privacy', 'Terms', 'Security', 'Cookies'],
}

export default function Footer() {
  return (
    <footer className="border-t bg-background py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-1 space-y-4">
            <Link href="/" className="flex items-center gap-2 font-bold text-lg">
              <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-violet-600 to-blue-600" />
              StreamAI
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              The fastest way to create professional AI-powered videos at scale.
            </p>
            <div className="flex gap-2">
              <a
                href="#"
                className="flex h-8 w-8 items-center justify-center rounded-full border text-xs hover:bg-muted transition-colors"
                aria-label="Twitter / X"
              >
                𝕏
              </a>
              <a
                href="#"
                className="flex h-8 w-8 items-center justify-center rounded-full border text-xs hover:bg-muted transition-colors"
                aria-label="LinkedIn"
              >
                in
              </a>
              <a
                href="#"
                className="flex h-8 w-8 items-center justify-center rounded-full border text-xs hover:bg-muted transition-colors"
                aria-label="YouTube"
              >
                ▶
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(links).map(([group, items]) => (
            <div key={group} className="space-y-3">
              <h4 className="text-sm font-semibold">{group}</h4>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t pt-8 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} StreamAI, Inc. All rights reserved.</p>
          <p>Built with ❤️ for creators everywhere</p>
        </div>
      </div>
    </footer>
  )
}
