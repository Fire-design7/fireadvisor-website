import { LinkButton } from "@/components/Button";
import { siteConfig } from "@/content/site-config";

// Closing block of every article: readers arrive from search, so the page has
// to offer a next step instead of ending on a list. `service` pre-selects the
// matching option in the inquiry form.
export function ArticleCta({
  labels,
  service,
}: {
  labels: { title: string; text: string; inquiry: string; call: string };
  service?: string;
}) {
  return (
    <aside className="mt-12 max-w-3xl rounded-2xl border border-amber-200 bg-amber-50 p-6 sm:p-8">
      <h2 className="text-xl font-bold text-slate-900">{labels.title}</h2>
      <p className="mt-2 text-slate-700">{labels.text}</p>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <LinkButton href={service ? `/kontakti?service=${service}` : "/kontakti"}>
          {labels.inquiry}
        </LinkButton>
        <a
          href={siteConfig.phoneHref}
          className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-100"
        >
          {labels.call}: {siteConfig.phone}
        </a>
      </div>
    </aside>
  );
}
