import { ProductStillScale } from "./ProductStillScale";
import { githubSourceUrl, landingCopy } from "@/lib/copy";
import styles from "./landing.module.css";

function GitHubButton() {
  return (
    <a className={styles.primaryButton} href={githubSourceUrl}>
      {landingCopy.primaryCta}
    </a>
  );
}

export function LandingPage() {
  return (
    <div className={styles.page}>
      <a className={styles.skip} href={`#${landingCopy.howItWorksId}`}>
        Skip to how it works
      </a>
      <main>
        <section className={styles.hero} aria-labelledby="hero-heading">
          <div className={styles.heroCopy}>
            <p className={styles.brand}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/landing/phosphor-graph.svg"
                alt=""
                width={20}
                height={20}
              />
              <span>{landingCopy.brand}</span>
            </p>
            <h1 id="hero-heading" className={styles.headline}>
              {landingCopy.headline}
            </h1>
            <p className={styles.supporting}>{landingCopy.supporting}</p>
            <div className={styles.ctaGroup}>
              <GitHubButton />
              <a
                className={styles.secondaryButton}
                href={`#${landingCopy.howItWorksId}`}
              >
                {landingCopy.secondaryCta}
              </a>
            </div>
          </div>
          <div className={styles.stillWrap}>
            <ProductStillScale />
          </div>
        </section>

        <div id={landingCopy.howItWorksId} className={styles.belowFold}>
          <section className={styles.section} aria-labelledby="what-heading">
            <p className={styles.sectionLabel}>{landingCopy.whatLabel}</p>
            <h2 id="what-heading" className={styles.sectionTitle}>
              {landingCopy.supporting}
            </h2>
            <p className={styles.sectionBody}>{landingCopy.whatBody}</p>
          </section>
          <div className={styles.rule} />
          <section className={styles.section} aria-labelledby="manifesto-heading">
            <p className={styles.sectionLabel}>{landingCopy.manifestoLabel}</p>
            <h2 id="manifesto-heading" className={styles.sectionTitle}>
              {landingCopy.manifestoLine}
            </h2>
            <p className={styles.sectionBody}>{landingCopy.manifestoBody}</p>
          </section>
          <div className={styles.rule} />
          <section className={styles.section} aria-labelledby="repeat-heading">
            <p className={styles.sectionLabel}>{landingCopy.brand}</p>
            <h2 id="repeat-heading" className={styles.sectionTitle}>
              {landingCopy.headline}
            </h2>
            <GitHubButton />
          </section>
        </div>
      </main>
    </div>
  );
}
