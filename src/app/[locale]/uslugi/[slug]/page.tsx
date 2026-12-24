import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Container } from "@/components/Container";
import { PageHero } from "@/components/PageHero";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { BlogFigure } from "@/components/BlogFigure";
import { BlogCard } from "@/components/BlogCard";
import { QuoteForm } from "@/components/QuoteForm";
import { DirectContactButtons } from "@/components/DirectContactButtons";
import { Link } from "@/i18n/navigation";
import { services, getServiceBySlug } from "@/content/services";
import { siteConfig } from "@/content/site-config";
import { getPostsForService } from "@/lib/blog";
import { pageAlternates, pageSocial, searchMetaFor } from "@/lib/seo";
import type { Locale } from "@/i18n/routing";
import type { Metadata } from "next";

// Section anchor → inquiry-form refinement, so "request design" on the fire
// alarm page arrives at the form with that option already ticked.
const sectionScope: Record<string, string> = {
  proektirane: "design",
  izgrazhdane: "installation",
  poddrazhka: "maintenance",
};

// Services with a confirmed turnaround: quote within 24 h, done within 5
// working days after the site visit and documents.
const TIMELINE_SLUGS = new Set(["evakuatsionni-shemi", "pozharno-dosie"]);

// Services people usually need together with this one. Without an entry the
// page falls back to the main services.
const relatedServices: Record<string, string[]> = {
  "evakuatsionni-shemi": ["pozharno-dosie", "evakuatsionno-osvetlenie", "odit-i-pregled"],
  "pozharno-dosie": ["evakuatsionni-shemi", "podarzhka-i-kontrol", "odit-i-pregled"],
  pozharoizvestyavane: ["gasitelni-instalatsii", "chast-pozharna-bezopasnost", "pozharno-dosie"],
  "konsultatsii-po-pozharna-bezopasnost": ["pozharno-dosie", "evakuatsionni-shemi", "pozharoizvestyavane"],
  "chast-pozharna-bezopasnost": ["pregled-na-proekti", "pozharoizvestyavane", "vsodt"],
  vsodt: ["chast-pozharna-bezopasnost", "gasitelni-instalatsii", "pozharoizvestyavane"],
  "gasitelni-instalatsii": ["pozharoizvestyavane", "vsodt", "chast-pozharna-bezopasnost"],
  "evakuatsionno-osvetlenie": ["evakuatsionni-shemi", "chast-pozharna-bezopasnost", "pozharno-dosie"],
};
const DEFAULT_RELATED = ["evakuatsionni-shemi", "pozharno-dosie", "pozharoizvestyavane"];

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  const content = service[locale];
  const path = `/uslugi/${slug}`;
  // Search title/description are tuned separately from the on-page heading;
  // without an override they fall back to the visible title and lead text.
  const meta = searchMetaFor(locale, path, { title: content.title, description: content.short });
  const cover = service.cover ? `/services/covers/${locale}-${slug}.jpg` : undefined;
  return {
    title: meta.title,
    description: meta.description,
    alternates: pageAlternates(locale, path),
    ...pageSocial(locale, content.title, meta.description, "website", cover),
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const t = await getTranslations("services");
  const tCommon = await getTranslations("common");
  const tHome = await getTranslations("home");
  const content = service[locale];
  const faqs = service.faqs.map((f) => f[locale]);
  const base = locale === "en" ? `${siteConfig.url}/en` : siteConfig.url;
  const articles = getPostsForService(locale, slug);
  const related = (relatedServices[slug] ?? DEFAULT_RELATED)
    .filter((s) => s !== slug)
    .map((s) => getServiceBySlug(s))
    .filter((s) => s !== undefined);
  const contactLabels = {
    call: tCommon("call"),
    whatsapp: tCommon("whatsapp"),
    viber: tCommon("viber"),
  };
  const whatsappMessage = t("whatsappMessage", { service: content.title });
  // Turnaround the owner confirmed for these two services only — the same
  // promise the ads make, so the landing page has to show it too.
  const showTimeline = TIMELINE_SLUGS.has(service.slug);
  // Same facts as the homepage "why us" block — nothing new is claimed here.
  const trustPoints = [
    { title: tHome("whyUsLicensedTitle"), text: tHome("whyUsLicensedText") },
    { title: tHome("whyUsCoverageTitle"), text: tHome("whyUsCoverageText") },
    { title: tHome("whyUsFullServiceTitle"), text: tHome("whyUsFullServiceText") },
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: locale === "bg" ? "Начало" : "Home", item: base },
            { "@type": "ListItem", position: 2, name: t("hubTitle"), item: `${base}/uslugi` },
            { "@type": "ListItem", position: 3, name: content.title, item: `${base}/uslugi/${service.slug}` },
          ],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: content.title,
          description: content.body,
          url: `${base}/uslugi/${service.slug}`,
          ...(service.cover
            ? { image: `${siteConfig.url}/services/covers/${locale}-${service.slug}.jpg` }
            : {}),
          areaServed: { "@type": "Country", name: "Bulgaria" },
          provider: {
            "@type": "ProfessionalService",
            "@id": `${siteConfig.url}/#business`,
            name: siteConfig.name,
            url: siteConfig.url,
            telephone: siteConfig.phone,
          },
          ...(content.sections
            ? {
                hasOfferCatalog: {
                  "@type": "OfferCatalog",
                  name: content.title,
                  itemListElement: content.sections.map((section) => ({
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: section.title,
                      description: section.body,
                      url: `${base}/uslugi/${service.slug}#${section.id}`,
                    },
                  })),
                },
              }
            : {}),
        }}
      />
      {faqs.length > 0 && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }}
        />
      )}

      <PageHero title={content.title} subtitle={content.short}>
        {/* Ad visitors decide in the first screen: the two ways to act and
            the confirmed credentials, before any reading. */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href="#zapitvane"
            className="inline-flex items-center justify-center rounded-full bg-amber-500 px-6 py-3 text-sm font-semibold text-slate-900 transition-colors hover:bg-amber-400"
          >
            {tCommon("sendInquiry")}
          </a>
          <a
            href={siteConfig.phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white"
          >
            {tCommon("call")}: {siteConfig.phone}
          </a>
        </div>
        <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-300">
          {[tHome("trustKiip"), tHome("trustGdpzn"), t("heroCoverage")].map((item) => (
            <li key={item} className="flex items-center gap-1.5">
              <span aria-hidden className="text-amber-400">✓</span>
              {item}
            </li>
          ))}
        </ul>
        {showTimeline && (
          <div className="mt-4">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-white">
              {[t("timelineOffer"), t("timelineDelivery")].map((item) => (
                <li key={item} className="flex items-center gap-1.5">
                  <span aria-hidden className="text-amber-400">✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-1.5 text-xs text-slate-400">{t("timelineNote")}</p>
          </div>
        )}
      </PageHero>

      <Container className="grid gap-12 py-16 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <p className="text-lg leading-relaxed text-slate-700">
            {content.body}
          </p>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-800">
            {tCommon("applicableStandard")}: {service.standard}
          </div>

          {service.image && (
            <BlogFigure
              src={service.image.src}
              alt={service.image[locale].alt}
              width={service.image.width}
              height={service.image.height}
              caption={service.image[locale].caption}
              fullSizeLabel={locale === "en" ? "Open full size" : "Отвори в пълен размер"}
            />
          )}

          <div className="mt-10">
            <h2 className="text-lg font-bold text-slate-900">
              {content.situations ? t("forWhomTitle") : t("whenNeededTitle")}
            </h2>
            {content.situations && (
              <ul className="mt-3 space-y-2">
                {content.situations.map((item, i) => (
                  <li key={i} className="flex gap-2 text-sm leading-relaxed text-slate-700">
                    <span aria-hidden className="mt-0.5 text-amber-600">&rarr;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-3 text-base leading-relaxed text-slate-700">{content.whenNeeded}</p>
          </div>

          {content.requirements && (
            <div className="mt-10">
              <h2 className="text-lg font-bold text-slate-900">{content.requirements.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">{content.requirements.intro}</p>
              <table className="mt-3 w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b-2 border-slate-300">
                    {content.requirements.head.map((h) => (
                      <th key={h} scope="col" className="py-2 pr-4 font-semibold text-slate-900">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {content.requirements.rows.map(([label, value]) => (
                    <tr key={label} className="border-b border-slate-200 align-top">
                      <th scope="row" className="py-2 pr-4 font-medium text-slate-900">{label}</th>
                      <td className="py-2 text-slate-700">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{content.requirements.note}</p>
            </div>
          )}

          {content.sections && (
            <div className="mt-10 space-y-6">
              <h2 className="text-lg font-bold text-slate-900">{t("whatIncludesTitle")}</h2>
              <nav aria-label={t("whatIncludesTitle")} className="flex flex-wrap gap-2">
                {content.sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-sm font-semibold text-slate-700 hover:border-amber-300 hover:bg-amber-50"
                  >
                    {section.title}
                  </a>
                ))}
              </nav>
              {content.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6"
                >
                  <h3 className="text-base font-bold text-slate-900">{section.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">{section.body}</p>
                  <ul className="mt-3 space-y-2">
                    {section.items.map((item, i) => (
                      <li key={i} className="flex gap-2 text-sm leading-relaxed text-slate-700">
                        <span aria-hidden className="mt-0.5 text-amber-600">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  {sectionScope[section.id] && (
                    <Link
                      href={`/kontakti?service=${service.slug}&scope=${sectionScope[section.id]}`}
                      className="mt-4 inline-flex text-sm font-semibold text-slate-900 hover:text-amber-700"
                    >
                      {t("sectionCta", { section: section.title.toLowerCase() })} &rarr;
                    </Link>
                  )}
                </section>
              ))}
            </div>
          )}

          <div className={`mt-10 grid gap-10 ${content.sections ? "" : "sm:grid-cols-2"}`}>
            {!content.sections && (
              <div>
                <h2 className="text-lg font-bold text-slate-900">{t("whatIncludesTitle")}</h2>
                <ul className="mt-3 space-y-2">
                  {content.whatIncludes.map((item, i) => (
                    <li key={i} className="flex gap-2 text-sm leading-relaxed text-slate-700">
                      <span aria-hidden className="mt-0.5 text-amber-600">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div>
              <h2 className="text-lg font-bold text-slate-900">{t("infoNeededTitle")}</h2>
              <ul className="mt-3 space-y-2">
                {content.infoNeeded.map((item, i) => (
                  <li key={i} className="flex gap-2 text-sm leading-relaxed text-slate-700">
                    <span aria-hidden className="mt-0.5 text-amber-600">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {content.priceFactors && (
            <div className="mt-10">
              <h2 className="text-lg font-bold text-slate-900">{t("priceTitle")}</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">{t("priceText")}</p>
              <ul className="mt-3 space-y-2">
                {content.priceFactors.map((item) => (
                  <li key={item} className="flex gap-2 text-sm leading-relaxed text-slate-700">
                    <span aria-hidden className="mt-0.5 text-amber-600">&rarr;</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-10 flex flex-col gap-4 rounded-2xl bg-amber-50 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-bold text-slate-900">{t("midCtaTitle")}</p>
              <p className="mt-1 text-sm leading-relaxed text-slate-700">{t("midCtaText")}</p>
            </div>
            <a
              href="#zapitvane"
              className="inline-flex shrink-0 items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-700"
            >
              {tCommon("sendInquiry")}
            </a>
          </div>

          <div className="mt-10">
            <h2 className="text-lg font-bold text-slate-900">{t("processTitle")}</h2>
            <ol className="mt-4 space-y-4">
              {content.process.map((step, i) => (
                <li key={i} className="flex gap-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-amber-400">
                    {i + 1}
                  </span>
                  <span className="pt-0.5 text-sm leading-relaxed text-slate-700">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-12 rounded-2xl bg-slate-900 p-6 sm:p-8">
            <h2 className="text-lg font-bold text-white">{t("trustTitle")}</h2>
            <ul className="mt-5 grid gap-5 sm:grid-cols-3">
              {trustPoints.map((point) => (
                <li key={point.title}>
                  <p className="text-sm font-semibold text-amber-400">{point.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{point.text}</p>
                </li>
              ))}
            </ul>
          </div>

          {faqs.length > 0 && (
            <div className="mt-12">
              <h2 className="text-xl font-bold text-slate-900">{t("faqTitle")}</h2>
              <div className="mt-6">
                <Faq items={faqs} />
              </div>
            </div>
          )}

          {/* The inquiry form right on the page, so a visitor from an ad
              doesn't have to go looking for it. Service preselected. */}
          <section
            id="zapitvane"
            className="mt-12 scroll-mt-24 rounded-2xl border-2 border-amber-300 bg-white p-6 sm:p-8"
          >
            <h2 className="text-xl font-bold text-slate-900">
              {t("formTitle", { service: content.title })}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{t("formText")}</p>
            {showTimeline && (
              <p className="mt-2 text-sm font-semibold text-amber-800">{t("timelineForm")}</p>
            )}
            <ol className="mt-5 grid gap-3 sm:grid-cols-3">
              {[t("nextStep1"), t("nextStep2"), t("nextStep3")].map((step, i) => (
                <li key={i} className="flex gap-2.5 text-sm leading-snug text-slate-700">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-100 text-xs font-bold text-amber-800">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
            <div className="mt-6">
              <QuoteForm preselectedService={service.slug} />
            </div>
            <div className="mt-8 border-t border-slate-200 pt-6">
              <p className="text-sm font-semibold text-slate-900">{t("ctaQuick")}</p>
              <div className="mt-3">
                <DirectContactButtons labels={contactLabels} message={whatsappMessage} />
              </div>
            </div>
          </section>

          {/* Below the form on purpose: reading on must not come before asking. */}
          {articles.length > 0 && (
            <section className="mt-14">
              <h2 className="text-xl font-bold text-slate-900">{t("articlesTitle")}</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                {articles.map((post) => (
                  <BlogCard key={post.slug} post={post} headingLevel="h3" />
                ))}
              </div>
            </section>
          )}

          <section className="mt-12">
            <h2 className="text-xl font-bold text-slate-900">{t("relatedTitle")}</h2>
            <ul className="mt-4 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
              {related.map((s) => (
                <li key={s.slug}>
                  <Link href={`/uslugi/${s.slug}`} className="block p-5 hover:bg-amber-50">
                    <span className="font-semibold text-slate-900">{s[locale].title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-slate-600">{s[locale].short}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <Link
            href="/uslugi"
            className="mt-8 inline-flex text-sm font-semibold text-slate-600 hover:text-slate-900"
          >
            &larr; {tCommon("backToServices")}
          </Link>
        </div>

        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 lg:sticky lg:top-24">
          <h3 className="text-lg font-semibold text-slate-900">{t("ctaTitle")}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{t("ctaText")}</p>
          <a
            href="#zapitvane"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-amber-500 px-6 py-3 text-sm font-semibold text-slate-900 transition-colors hover:bg-amber-400"
          >
            {tCommon("sendInquiry")}
          </a>
          <div className="mt-3">
            <DirectContactButtons labels={contactLabels} message={whatsappMessage} />
          </div>
        </aside>
      </Container>

      {/* Phones: the ways to get in touch stay one tap away while reading. */}
      <div className="h-20 lg:hidden" aria-hidden />
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 px-3 py-2.5 shadow-[0_-4px_16px_rgba(15,23,42,0.08)] backdrop-blur lg:hidden">
        <div className="grid grid-cols-3 gap-2">
          <a
            href={siteConfig.phoneHref}
            className="inline-flex items-center justify-center rounded-full border border-slate-300 px-2 py-2.5 text-sm font-semibold text-slate-900"
          >
            {tCommon("call")}
          </a>
          <a
            href={`${siteConfig.whatsappHref}?text=${encodeURIComponent(whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-[#25D366] px-2 py-2.5 text-sm font-semibold text-white"
          >
            {tCommon("whatsapp")}
          </a>
          <a
            href="#zapitvane"
            className="inline-flex items-center justify-center rounded-full bg-amber-500 px-2 py-2.5 text-sm font-semibold text-slate-900"
          >
            {tCommon("inquiryShort")}
          </a>
        </div>
      </div>
    </>
  );
}

export const dynamicParams = false;
