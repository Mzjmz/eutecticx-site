import { BRAND, COPY, type Lang } from "../data/content";
import { BrandLogo } from "./BrandLogo";

interface HeaderProps {
  lang: Lang;
  palette: "titanium-kapton" | "carbon-copper";
  onToggleLang: () => void;
  onTogglePalette: () => void;
  onNavigate: (path: string) => void;
}

export function Header({
  lang,
  palette,
  onToggleLang,
  onTogglePalette,
  onNavigate
}: HeaderProps) {
  const isDark = palette === "carbon-copper";

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a
          href="/"
          className="brand-link"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("/");
          }}
        >
          <BrandLogo size={34} />
          <span className="brand-wordmark">
            <span className="brand-primary">
              {lang === "en" ? BRAND.enName : BRAND.zhName}
            </span>
            <span className="brand-sub">
              {lang === "en" ? `${BRAND.zhName} · VERTICAL AI` : `${BRAND.enName} · 垂类智能`}
            </span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          <a
            href="/#workbench"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/#workbench");
            }}
          >
            {COPY.nav.workbench[lang]}
          </a>
          <a
            href="/#capabilities"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/#capabilities");
            }}
          >
            {COPY.nav.capabilities[lang]}
          </a>
          <a
            href="/#architecture"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/#architecture");
            }}
          >
            {COPY.nav.architecture[lang]}
          </a>
          <a
            href="/#benchmarks"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/#benchmarks");
            }}
          >
            {COPY.nav.benchmarks[lang]}
          </a>
          <a
            href="/#horizon"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/#horizon");
            }}
          >
            {COPY.nav.horizon[lang]}
          </a>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-pill-btn mono"
            onClick={onToggleLang}
            aria-label={lang === "en" ? "Switch to Chinese" : "切换到英文"}
          >
            {lang === "en" ? "中文" : "EN"}
          </button>

          <button
            type="button"
            className="icon-pill-btn"
            onClick={onTogglePalette}
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            title={isDark ? "Titanium Ceramic (Light)" : "Carbon Copper (Dark)"}
          >
            {isDark ? "☀" : "☾"}
          </button>

          <a
            href="/#contact"
            className="btn btn-primary btn-sm"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("/#contact");
            }}
          >
            {COPY.nav.cta[lang]}
          </a>
        </div>
      </div>
    </header>
  );
}
