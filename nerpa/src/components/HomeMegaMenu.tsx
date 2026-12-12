import { withBase } from "@/lib/base";
import { ChevronRight, Landmark } from "lucide-react";

export type HomeMenuId = "hub" | "portal" | "investor" | "consortium";

type MenuItem = { label: string; href: string };
type MenuGroup = { title: string; items: MenuItem[] };

export const MENUS: Record<HomeMenuId, { title: string; subtitle: string; groups: MenuGroup[] }> = {
  hub: {
    title: "Central Hub",
    subtitle: "The national programme, sector by sector",
    groups: [
      {
        title: "Programme",
        items: [
          { label: "Vision 2026–2040", href: "/#vision" },
          { label: "National Vision", href: "/vision" },
          { label: "Governance", href: "/governance" },
          { label: "Timeline", href: "/#timeline" },
        ],
      },
      {
        title: "Sectors",
        items: [
          { label: "Mining & Minerals", href: "/sector/mining" },
          { label: "Agriculture & Food", href: "/sector/agriculture" },
          { label: "Energy & Power", href: "/sector/energy" },
          { label: "Healthcare", href: "/sector/healthcare" },
          { label: "Education", href: "/sector/education" },
          { label: "Water", href: "/sector/water" },
          { label: "Banking & Finance", href: "/sector/finance" },
          { label: "Technology", href: "/sector/technology" },
          { label: "Infrastructure", href: "/sector/infrastructure" },
          { label: "Housing", href: "/sector/housing" },
        ],
      },
      {
        title: "Places",
        items: [
          { label: "Province Atlas", href: "/provinces" },
          { label: "Provinces on this page", href: "/#provinces" },
          { label: "Manufacturing", href: "/manufacturing" },
          { label: "Industries", href: "/industries" },
        ],
      },
    ],
  },
  portal: {
    title: "Minerals Portal",
    subtitle: "Deposits, provinces and the capital model",
    groups: [
      {
        title: "Portal",
        items: [
          { label: "Portal home", href: "/minerals-portal" },
          { label: "Mineral database", href: "/minerals" },
          { label: "Mining sector", href: "/sector/mining" },
        ],
      },
      {
        title: "Capital",
        items: [
          { label: "Nerpa Capital", href: "/nerpa-capital" },
          { label: "Investment calculator", href: "/calculator" },
          { label: "Live dashboard", href: "/dashboard" },
        ],
      },
    ],
  },
  investor: {
    title: "Investor Intelligence",
    subtitle: "Tools for comparing opportunities",
    groups: [
      {
        title: "Tools",
        items: [
          { label: "Live dashboard", href: "/dashboard" },
          { label: "ROI calculator", href: "/calculator" },
          { label: "Sector explorer", href: "/explorer" },
          { label: "Development timeline", href: "/timeline" },
        ],
      },
      {
        title: "Briefings",
        items: [
          { label: "Industries", href: "/industries" },
          { label: "Manufacturing", href: "/manufacturing" },
          { label: "Publications", href: "/publications" },
          { label: "Resource centre", href: "/resource" },
          { label: "Contact the team", href: "/contact" },
        ],
      },
    ],
  },
  consortium: {
    title: "Consortium Overview",
    subtitle: "Partners, research and how to take part",
    groups: [
      {
        title: "Consortium",
        items: [
          { label: "Consortium", href: "/consortium" },
          { label: "On this page", href: "/#consortium" },
          { label: "Engagement", href: "/engagement" },
          { label: "Governance", href: "/governance" },
        ],
      },
      {
        title: "Knowledge",
        items: [
          { label: "Publications", href: "/publications" },
          { label: "Resource centre", href: "/resource" },
          { label: "National vision", href: "/vision" },
          { label: "Contact", href: "/contact" },
        ],
      },
    ],
  },
};

export const HomeMegaMenu = ({ id, onNavigate }: { id: HomeMenuId; onNavigate: (href: string) => void }) => {
  const menu = MENUS[id];
  return (
    <div className="nx-mega" onClick={(e) => e.stopPropagation()}>
      <div className="nx-mega-inner">
        <div className="nx-mega-intro">
          <p>NERPA</p>
          <h3>{menu.title}</h3>
          <span>{menu.subtitle}</span>
          <button type="button" onClick={() => onNavigate(menu.groups[0].items[0].href)}>
            Explore {menu.title} →
          </button>
        </div>
        <div className="nx-mega-cols">
          {menu.groups.map((group) => (
            <div key={group.title} className={group.items.length > 6 ? "wide" : ""}>
              <h4>{group.title}</h4>
              <ul>
                {group.items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={withBase(item.href)}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
                        e.preventDefault();
                        onNavigate(item.href);
                      }}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
