import { BRAND, COPY, type Lang } from "../data/content";

interface LegalPageProps {
  kind: "privacy" | "terms";
  lang: Lang;
  onBack: () => void;
}

export function LegalPage({ kind, lang, onBack }: LegalPageProps) {
  const isPrivacy = kind === "privacy";

  return (
    <main className="legal-wrap">
      <div style={{ marginBottom: "18px" }}>
        <button type="button" className="btn btn-outline btn-sm" onClick={onBack}>
          ← {COPY.footer.backHome[lang]}
        </button>
      </div>

      <article className="legal-card">
        <span className="section-kicker">{BRAND.enName} · {BRAND.zhName}</span>
        <h1>
          {isPrivacy
            ? lang === "en"
              ? "Privacy Policy"
              : "隐私政策"
            : lang === "en"
              ? "Terms of Service"
              : "服务条款"}
        </h1>
        <p className="mono" style={{ fontSize: "12px", color: "var(--ink-3)" }}>
          {lang === "en" ? "Last Updated: December 24, 2026" : "最后更新日期：2026年12月24日"}
        </p>

        {isPrivacy ? (
          lang === "en" ? (
            <>
              <h2>1. Information We Collect</h2>
              <p>
                EutecticX (&ldquo;we&rdquo;, &ldquo;our&rdquo;) operates {BRAND.domain}. This
                website is a static informational portal and does not deploy invasive third-party ad
                trackers. When you contact us via email ({BRAND.email}), we collect only the contact
                information and inquiry details you voluntarily send us.
              </p>
              <h2>2. Private Research &amp; Enterprise Data Isolation</h2>
              <p>
                For organizations deploying EutecticX software or pilot workspaces, all private
                documents, formulation ledgers, and experimental runs are strictly partitioned by
                project scope tags and are never mixed into public indices or used to train
                third-party foundation models without explicit written authorization.
              </p>
              <h2>3. Contact &amp; Data Requests</h2>
              <p>
                To request deletion or correction of inquiry correspondence, contact us directly at{" "}
                <a href={`mailto:${BRAND.email}`} style={{ color: "var(--accent-text)" }}>
                  {BRAND.email}
                </a>
                .
              </p>
            </>
          ) : (
            <>
              <h2>1. 信息收集说明</h2>
              <p>
                共晶万象（EutecticX，官网 {BRAND.domain}）本站点为纯静态信息展示门户，不植入第三方广告追踪代码。仅当您主动通过邮件（{BRAND.email}）与我们联系时，我们才会收到您主动提供的联系方式与咨询内容。
              </p>
              <h2>2. 私有科研与实验数据隔离</h2>
              <p>
                面向参与试点或私有化部署的高校课题组及企业客户，所有私有文献、配方台账与实验批次均按严格作用域（scope）物理或逻辑隔离，未经明确书面授权绝不混入公共检索库，亦不用于训练第三方基础模型。
              </p>
              <h2>3. 联系方式与数据权利</h2>
              <p>
                如需更正或删除您的咨询记录，请直接发信至{" "}
                <a href={`mailto:${BRAND.email}`} style={{ color: "var(--accent-text)" }}>
                  {BRAND.email}
                </a>
                。
              </p>
            </>
          )
        ) : lang === "en" ? (
          <>
            <h2>1. Scope of Website</h2>
            <p>
              This website provides an overview of EutecticX ({BRAND.zhName}) capabilities,
              technical architecture, and pilot collaboration options. Sample outputs displayed in
              the interactive workbench illustrate system behavior and do not constitute binding
              engineering certification for any specific material batch.
            </p>
            <h2>2. Scientific &amp; Engineering Verification</h2>
            <p>
              Although EutecticX engines enforce strict SI normalization, source provenance, and
              deterministic guardrails, final material selection, safety certification, and laboratory
              execution remain the responsibility of qualified domain engineers and researchers.
            </p>
            <h2>3. Intellectual Property &amp; Contact</h2>
            <p>
              All trademarks, diagrams, and original content on {BRAND.domain} belong to EutecticX. Questions regarding pilot licensing or enterprise terms may be directed to{" "}
              <a href={`mailto:${BRAND.email}`} style={{ color: "var(--accent-text)" }}>
                {BRAND.email}
              </a>
              .
            </p>
          </>
        ) : (
          <>
            <h2>1. 网站用途声明</h2>
            <p>
              本网站用于介绍共晶万象（EutecticX）的垂类智能技术架构、能力矩阵与试点合作方式。交互式工作台展示的样例结果用于说明系统机制，不构成对任何特定批次材料的工程合规背书。
            </p>
            <h2>2. 科研与工程复核责任</h2>
            <p>
              尽管我们的引擎内置严格的 SI 单位换算、原文溯源与确定性护栏机制，最终的工程选材、安全认证及实验室工艺执行仍需由具备相应资质的科研与工程人员复核确认。
            </p>
            <h2>3. 知识产权与联系</h2>
            <p>
              本网站全部品牌标识、架构图与原创文案归共晶万象（EutecticX）所有。如需咨询商业授权或试点协议，请联系{" "}
              <a href={`mailto:${BRAND.email}`} style={{ color: "var(--accent-text)" }}>
                {BRAND.email}
              </a>
              。
            </p>
          </>
        )}
      </article>
    </main>
  );
}
