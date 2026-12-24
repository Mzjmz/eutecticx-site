import { useEffect, useState } from "react";
import { BRAND, COPY, POLYMER_FAMILIES, type Lang } from "./data/content";
import { Header } from "./components/Header";
import { InteractiveWorkbench } from "./components/InteractiveWorkbench";
import { ContactSection } from "./components/ContactSection";
import { LegalPage } from "./components/LegalPage";

type Palette = "titanium-kapton" | "carbon-copper";

function normalizeRoute(pathname: string): "/" | "/privacy" | "/terms" {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/privacy") return "/privacy";
  if (clean === "/terms") return "/terms";
  return "/";
}

export function App() {
  const [lang, setLang] = useState<Lang>("en");
  const [palette, setPalette] = useState<Palette>("titanium-kapton");
  const [route, setRoute] = useState<"/" | "/privacy" | "/terms">(() =>
    normalizeRoute(window.location.pathname)
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-palette", palette);
  }, [palette]);

  useEffect(() => {
    document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
  }, [lang]);

  useEffect(() => {
    const onPopState = () => setRoute(normalizeRoute(window.location.pathname));
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = (path: string) => {
    const [rawPath, hash] = path.split("#");
    const target = normalizeRoute(rawPath || "/");
    const nextUrl = hash ? `${target}#${hash}` : target;
    if (window.location.pathname + window.location.hash !== nextUrl) {
      window.history.pushState({}, "", nextUrl);
    }
    setRoute(target);
    if (hash) {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <Header
        lang={lang}
        palette={palette}
        onToggleLang={() => setLang((prev) => (prev === "en" ? "zh" : "en"))}
        onTogglePalette={() =>
          setPalette((prev) =>
            prev === "titanium-kapton" ? "carbon-copper" : "titanium-kapton"
          )
        }
        onNavigate={navigate}
      />

      {route === "/privacy" ? (
        <LegalPage kind="privacy" lang={lang} onBack={() => navigate("/")} />
      ) : route === "/terms" ? (
        <LegalPage kind="terms" lang={lang} onBack={() => navigate("/")} />
      ) : (
        <main>
          {/* 1. Hero + Interactive Workbench */}
          <section className="hero-section">
            <div className="container">
              <div className="hero-top">
                <div className="eyebrow">
                  <span className="eyebrow-dot" />
                  <span>{COPY.hero.eyebrow[lang]}</span>
                </div>
                <h1 className="hero-title">
                  {COPY.hero.titleLead[lang]}
                  <span className="hero-title-accent">{COPY.hero.titleAccent[lang]}</span>
                </h1>
                <p className="hero-subtitle">{COPY.hero.subtitle[lang]}</p>
                <div className="hero-cta-row">
                  <a href="#capabilities" className="btn btn-primary">
                    {COPY.hero.primaryCta[lang]}
                  </a>
                  <a href="#contact" className="btn btn-outline">
                    {COPY.hero.secondaryCta[lang]}
                  </a>
                </div>
                <div className="hero-footnote">{COPY.hero.footnote[lang]}</div>
              </div>

              <InteractiveWorkbench lang={lang} />
            </div>
          </section>

          {/* 2. Problem Contrast */}
          <section className="section">
            <div className="container">
              <div className="section-head">
                <span className="section-kicker">{COPY.problems.kicker[lang]}</span>
                <h2 className="section-title">{COPY.problems.title[lang]}</h2>
                <p className="section-desc">{COPY.problems.desc[lang]}</p>
              </div>

              <div className="grid-2">
                {COPY.problems.items.map((item) => (
                  <div key={item.num} className="card">
                    <div className="card-index">GAP {item.num}</div>
                    <h3>{lang === "en" ? item.titleEn : item.titleZh}</h3>
                    <p>{lang === "en" ? item.problemEn : item.problemZh}</p>
                    <div className="contrast-row">
                      <span className="contrast-label">
                        {lang === "en" ? "EutecticX Fix" : "共晶解法"}
                      </span>
                      {lang === "en" ? item.fixEn : item.fixZh}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 3. Materials Vertical Intelligence Capabilities */}
          <section id="capabilities" className="section">
            <div className="container">
              <div className="section-head">
                <span className="section-kicker">{COPY.capabilities.kicker[lang]}</span>
                <h2 className="section-title">{COPY.capabilities.title[lang]}</h2>
                <p className="section-desc">{COPY.capabilities.desc[lang]}</p>
              </div>

              <div className="grid-2">
                {COPY.capabilities.pillars.map((pillar) => (
                  <div key={pillar.num} className="card">
                    <div className="card-index">{pillar.num}</div>
                    <h3>{lang === "en" ? pillar.titleEn : pillar.titleZh}</h3>
                    <p>{lang === "en" ? pillar.descEn : pillar.descZh}</p>
                    <div className="pill-list">
                      {pillar.tags.map((tag) => (
                        <span key={tag} className="badge">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 4. L1-L5 Verifiable Core Architecture */}
          <section id="architecture" className="section">
            <div className="container">
              <div className="section-head">
                <span className="section-kicker">{COPY.architecture.kicker[lang]}</span>
                <h2 className="section-title">{COPY.architecture.title[lang]}</h2>
                <p className="section-desc">{COPY.architecture.desc[lang]}</p>
              </div>

              <div className="arch-stack">
                {COPY.architecture.layers.map((layer) => (
                  <div key={layer.code} className="arch-layer">
                    <div className="arch-code">{layer.code}</div>
                    <div className="arch-name">
                      {lang === "en" ? layer.nameEn : layer.nameZh}
                    </div>
                    <div className="arch-detail">
                      {lang === "en" ? layer.detailEn : layer.detailZh}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 5. Proven Engineering Benchmarks */}
          <section id="benchmarks" className="section">
            <div className="container">
              <div className="section-head">
                <span className="section-kicker">{COPY.benchmarks.kicker[lang]}</span>
                <h2 className="section-title">{COPY.benchmarks.title[lang]}</h2>
                <p className="section-desc">{COPY.benchmarks.desc[lang]}</p>
              </div>

              <div className="grid-4">
                {COPY.benchmarks.metrics.map((m) => (
                  <div key={m.labelEn} className="metric-card">
                    <div className="metric-val">
                      {m.val}
                      <span>{m.suffix}</span>
                    </div>
                    <div className="metric-label">
                      {lang === "en" ? m.labelEn : m.labelZh}
                    </div>
                    <div className="metric-sub">
                      {lang === "en" ? m.subEn : m.subZh}
                    </div>
                  </div>
                ))}
              </div>

              <div className="family-strip">
                <span style={{ fontSize: "12.5px", fontWeight: 600, color: "var(--ink-2)" }}>
                  {COPY.benchmarks.familyLead[lang]}
                </span>
                {POLYMER_FAMILIES.map((fam) => (
                  <span key={fam} className="badge">
                    {fam}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* 6. Cross-Domain Eutecta Horizon */}
          <section id="horizon" className="section">
            <div className="container">
              <div className="section-head">
                <span className="section-kicker">{COPY.horizon.kicker[lang]}</span>
                <h2 className="section-title">{COPY.horizon.title[lang]}</h2>
                <p className="section-desc">{COPY.horizon.desc[lang]}</p>
              </div>

              <div className="grid-3">
                {COPY.horizon.phases.map((phase) => (
                  <div key={phase.badgeEn} className="card horizon-card">
                    <div>
                      <div
                        className={`phase-badge ${
                          phase.tone === "ok"
                            ? "badge-ok"
                            : phase.tone === "accent"
                              ? "badge-accent"
                              : "badge"
                        }`}
                        style={{ marginBottom: "14px" }}
                      >
                        {lang === "en" ? phase.badgeEn : phase.badgeZh}
                      </div>
                      <h3>{lang === "en" ? phase.titleEn : phase.titleZh}</h3>
                      <p>{lang === "en" ? phase.descEn : phase.descZh}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 7. Pilot & Contact */}
          <ContactSection lang={lang} />
        </main>
      )}

      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            © {BRAND.year} {COPY.footer.tagline[lang]}
          </div>
          <div className="footer-links">
            <a href={`mailto:${BRAND.email}`} className="mono">
              {BRAND.email}
            </a>
            <a
              href="/privacy"
              onClick={(e) => {
                e.preventDefault();
                navigate("/privacy");
              }}
            >
              {COPY.footer.privacy[lang]}
            </a>
            <a
              href="/terms"
              onClick={(e) => {
                e.preventDefault();
                navigate("/terms");
              }}
            >
              {COPY.footer.terms[lang]}
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
