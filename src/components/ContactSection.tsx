import { useState, type FormEvent } from "react";
import { BRAND, COPY, type Lang } from "../data/content";

interface ContactSectionProps {
  lang: Lang;
}

export function ContactSection({ lang }: ContactSectionProps) {
  const c = COPY.contact;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [org, setOrg] = useState("");
  const [interest, setInterest] = useState(0);
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const topic = c.form.interests[interest]?.[lang] ?? c.form.interests[0][lang];
    const subject = encodeURIComponent(`[EutecticX Pilot] ${topic} - ${org || name || "Inquiry"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nWork Email: ${email}\nOrganization: ${org}\nInterest: ${topic}\n\nDetails:\n${message}`
    );
    window.location.href = `mailto:${BRAND.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact-box">
          <div>
            <span className="section-kicker">{c.kicker[lang]}</span>
            <h2 className="section-title">{c.title[lang]}</h2>
            <p className="section-desc">{c.desc[lang]}</p>

            <div className="contact-email-card">
              <div>
                <div style={{ fontSize: "12px", color: "var(--ink-3)", marginBottom: "2px" }}>
                  {c.directLabel[lang]}
                </div>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="mono"
                  style={{ fontSize: "14.5px", fontWeight: 700, color: "var(--accent-text)" }}
                >
                  {BRAND.email}
                </a>
              </div>
              <button type="button" className="btn btn-outline btn-sm" onClick={handleCopy}>
                {copied ? c.copiedBtn[lang] : c.copyBtn[lang]}
              </button>
            </div>

            <div className="pill-list" style={{ marginTop: "18px" }}>
              <span className="badge">eutecticx.com</span>
              <span className="badge">{lang === "en" ? "Private Docker Pilot" : "支持本地 Docker 私有化试用"}</span>
              <span className="badge">{lang === "en" ? "Academic & Enterprise" : "面向高校课题组与企业研发"}</span>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="c-name">{c.form.name[lang]}</label>
                <input
                  id="c-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={lang === "en" ? "Dr. Wei Chen" : "陈伟 博士"}
                />
              </div>

              <div className="field">
                <label htmlFor="c-email">{c.form.email[lang]}</label>
                <input
                  id="c-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@organization.com"
                />
              </div>

              <div className="field field-full">
                <label htmlFor="c-org">{c.form.org[lang]}</label>
                <input
                  id="c-org"
                  type="text"
                  value={org}
                  onChange={(e) => setOrg(e.target.value)}
                  placeholder={
                    lang === "en"
                      ? "Polymer R&D Lab / Enterprise Materials Team"
                      : "高分子材料课题组 / 新材料研发中心"
                  }
                />
              </div>

              <div className="field field-full">
                <label htmlFor="c-interest">{c.form.interest[lang]}</label>
                <select
                  id="c-interest"
                  value={interest}
                  onChange={(e) => setInterest(Number(e.target.value))}
                >
                  {c.form.interests.map((opt, idx) => (
                    <option key={opt.en} value={idx}>
                      {opt[lang]}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field field-full">
                <label htmlFor="c-msg">{c.form.message[lang]}</label>
                <textarea
                  id="c-msg"
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    lang === "en"
                      ? "Share your target material families, document volume, or integration needs..."
                      : "请简要介绍您关注的材料体系、文献/实验数据规模或部署需求..."
                  }
                />
              </div>

              <div className="field field-full">
                <button type="submit" className="btn btn-accent" style={{ width: "100%" }}>
                  {c.form.submit[lang]}
                </button>
              </div>
            </div>

            {submitted && (
              <div className="wb-notice" style={{ marginTop: "12px" }}>
                <span>{c.form.sentNote[lang]}</span>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
