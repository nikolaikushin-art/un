/**
 * The UNERA menu and footer shared with the main site, so both read as one website.
 * Plain anchors on purpose: these leave the NERPA router. Styles are in index.css.
 */
const LINKS = [
  ["/", "Home"],
  ["/about", "Who We Are"],
  ["/capabilities", "What We Do"],
  ["/countries", "Global Impact"],
  ["/insights", "Insights"],
  ["/nerpa/", "NERPA"],
  ["/contact", "Contact"],
] as const;

const Links = () => (
  <>
    {LINKS.map(([href, label]) => (
      <a key={href} href={href} aria-current={href === "/nerpa/" ? "true" : undefined}>
        {label}
      </a>
    ))}
  </>
);

export const UneraBar = () => (
  <div className="unera-bar">
    <a href="/" className="unera-bar-logo">
      <img src="/assets/logo-unera.png" alt="UNERA" />
    </a>
    <nav aria-label="UNERA">
      <Links />
    </nav>
  </div>
);

export const UneraFooter = () => (
  <div className="unera-foot">
    <nav aria-label="UNERA footer">
      <Links />
    </nav>
    <p>© 2026 Universal Economic Reform Alliance (UNERA). NERPA was invented by UNERA.</p>
  </div>
);
