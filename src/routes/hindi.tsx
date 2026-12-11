import { createFileRoute } from "@tanstack/react-router";
import type { JSX } from "react";

import { Invitation } from "@/components/invite/invitation";

const TITLE = "प्रसून एवं नव्या — शुभ विवाह · 31 जनवरी 2027";
const DESCRIPTION =
  "बाबा बैद्यनाथ एवं माता पार्वती के आशीर्वाद से, प्रसून एवं नव्या के शुभ विवाह में आप सादर आमंत्रित हैं — धनबाद, झारखंड।";

export const Route = createFileRoute("/hindi")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HindiInvitation,
});

function HindiInvitation(): JSX.Element {
  return <Invitation lang="hi" />;
}
