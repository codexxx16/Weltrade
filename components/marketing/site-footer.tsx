import Link from "next/link";

const COLUMNS = [
  { title: "Trading", links: [["Accounts", "/accounts"], ["Platforms", "/platforms"], ["Copy trading", "/copy-trading"]] },
  { title: "Company", links: [["About us", "/about"], ["Contact", "/contact"], ["Careers", "/about"]] },
  { title: "Resources", links: [["Market news", "/platforms"], ["Trading hours", "/platforms"], ["Glossary", "/about"]] },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border-subtle bg-surface-base">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid size-8 place-items-center rounded-[10px] bg-action-primary-bg text-[15px] font-bold text-action-primary-fg">
                W
              </span>
              <span className="text-h2 font-semibold">Weltrade</span>
            </div>
            <p className="mt-3 max-w-xs text-caption leading-relaxed text-text-secondary">
              Multi-asset brokerage since 2006. Serving traders in 40+ countries with transparent pricing and
              execution you can measure.
            </p>
          </div>
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h2 className="text-caption font-semibold uppercase tracking-wider text-text-primary">{col.title}</h2>
              <ul className="mt-3 space-y-2">
                {col.links.map(([label, href]) => (
                  <li key={label}>
                    <Link href={href ?? "/"} className="text-caption text-text-secondary hover:text-text-primary">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-md border border-border-subtle bg-surface-raised p-4">
          <h2 className="text-caption font-semibold text-text-primary">Risk warning</h2>
          <p className="mt-2 text-caption leading-relaxed text-text-secondary">
            CFDs are complex instruments and come with a high risk of losing money rapidly due to leverage. Between
            74–89% of retail investor accounts lose money when trading CFDs. You should consider whether you
            understand how CFDs work and whether you can afford to take the high risk of losing your money. Past
            performance is not a reliable indicator of future results.
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-border-subtle pt-6 text-caption text-text-secondary sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Weltrade. All rights reserved.</p>
          <p>Demo environment — no live orders are routed.</p>
        </div>
      </div>
    </footer>
  );
}
