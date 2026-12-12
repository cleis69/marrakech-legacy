import { createFileRoute, notFound } from "@tanstack/react-router";

import { teteGuide, trouverGuide } from "@/components/citystar/guides/donnees";
import { GuidePage } from "@/components/citystar/pages/GuidesPages";
import { SiteChrome } from "@/components/citystar/site";

const LANGUE = "en" as const;

export const Route = createFileRoute("/en/guides/$slug")({
  beforeLoad: ({ params }) => {
    if (!trouverGuide(LANGUE, params.slug)) throw notFound();
  },
  head: ({ params }) => teteGuide(LANGUE, params.slug),
  component: Page,
});

function Page() {
  const { slug } = Route.useParams();
  const guide = trouverGuide(LANGUE, slug);
  if (!guide) throw notFound();
  return (
    <SiteChrome langue={LANGUE}>
      <GuidePage langue={LANGUE} cle={guide.cle} />
    </SiteChrome>
  );
}
