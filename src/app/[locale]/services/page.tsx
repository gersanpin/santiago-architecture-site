import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/Reveal";
import { buildMetadata } from "@/lib/seo";
import {
  buildFaqStructuredData,
  StructuredData,
} from "@/components/StructuredData";
import type { Locale } from "@/i18n/routing";
import styles from "../content.module.css";

type Props = {
  params: Promise<{ locale: string }>;
};

const DO_KEYS = [
  "architecture",
  "designBuild",
  "masterplan",
  "development",
] as const;

const WHERE_KEYS = ["residential", "hospitality", "largeScale"] as const;

const FAQ_KEYS = ["what", "where", "build", "who", "start"] as const;

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Meta" });
  return buildMetadata({
    locale: locale as Locale,
    pathname: `/${locale}/services`,
    title: t("servicesTitle"),
    description: t("servicesDescription"),
  });
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Services");
  const faq = FAQ_KEYS.map((key) => ({
    key,
    question: t(`faq.items.${key}.q`),
    answer: t(`faq.items.${key}.a`),
  }));

  return (
    <div className={`${styles.stage} ${styles.stageScroll}`}>
      <StructuredData data={buildFaqStructuredData(faq)} />
      <div className={`${styles.shell} ${styles.servicesShell}`}>
        <Reveal className={styles.servicesIntro}>
          <h1 className={styles.title}>{t("title")}</h1>
          <hr className={styles.rule} />
          <p className={styles.statement}>{t("lead")}</p>
          <p className={styles.body}>{t("intro")}</p>
        </Reveal>

        <Reveal as="section" className={styles.serviceGroup} delay={1}>
          <h2 className={styles.sectionLabel}>{t("doTitle")}</h2>
          <ul className={styles.serviceList}>
            {DO_KEYS.map((item, index) => (
              <li key={item}>
                <h3>
                  <span className={styles.serviceIndex}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.serviceSep} aria-hidden="true">
                    —
                  </span>
                  {t(`items.${item}.title`)}
                </h3>
                <p>{t(`items.${item}.body`)}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal as="section" className={styles.serviceGroup} delay={2}>
          <h2 className={styles.sectionLabel}>{t("whereTitle")}</h2>
          <ul className={styles.serviceList}>
            {WHERE_KEYS.map((item, index) => (
              <li key={item}>
                <h3>
                  <span className={styles.serviceIndex}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.serviceSep} aria-hidden="true">
                    —
                  </span>
                  {t(`items.${item}.title`)}
                </h3>
                <p>{t(`items.${item}.body`)}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal as="section" className={styles.serviceGroup} delay={1}>
          <h2 className={styles.sectionLabel}>{t("faq.title")}</h2>
          <ul className={styles.serviceList}>
            {faq.map((item) => (
              <li key={item.key}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal as="p" className={styles.servicesClosing} delay={1}>
          {t("closing")}
        </Reveal>

        <Reveal className={styles.pageCta} delay={2}>
          <Link href="/contact?start=1" className={styles.pageCtaLink}>
            {t("cta")}
          </Link>
        </Reveal>
      </div>
    </div>
  );
}
