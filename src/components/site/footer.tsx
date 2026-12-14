// Required by the Breathe License 1.0 (the vendored Bloom package) and its
// modification-notice rules. Intentionally English-only: it is shown as is in
// every language and is not part of the translation catalogs.
export const BLOOM_NOTICE =
  'Interface built with Bloom by The Oxy Collective, licensed under the Breathe License 1.0. This copy of Bloom has been modified.'

export function SiteFooter() {
  return (
    <footer
      lang="en"
      data-testid="site-footer"
      className="mt-8 border-t border-border pt-4 pb-2"
    >
      <p className="text-xs leading-relaxed text-muted-foreground break-words">
        {BLOOM_NOTICE}
      </p>
    </footer>
  )
}
