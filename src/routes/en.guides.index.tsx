import { createFileRoute } from "@tanstack/react-router";

import { teteIndex } from "@/components/citystar/guides/donnees";
import { GuidesPage } from "@/components/citystar/pages/GuidesPages";
import { SiteChrome } from "@/components/citystar/site";

const LANGUE = "en" as const;

export const Route = createFileRoute("/en/guides/")({
  head: () => teteIndex(LANGUE),
  component: Page,
});

function Page() {
  return (
    <SiteChrome langue={LANGUE}>
      <GuidesPage langue={LANGUE} />
    </SiteChrome>
  );
}
