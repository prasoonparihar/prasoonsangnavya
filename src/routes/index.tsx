import { createFileRoute } from "@tanstack/react-router";
import type { JSX } from "react";

import { Invitation } from "@/components/invite/invitation";

const TITLE = "Prasoon & Navya — Shubh Vivah · 31 January 2027";
const DESCRIPTION =
  "With the blessings of Baba Baidyanath & Mata Parvati, you are warmly invited to the wedding of Prasoon & Navya in Dhanbad, Jharkhand.";

export const Route = createFileRoute("/")({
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
  component: EnglishInvitation,
});

function EnglishInvitation(): JSX.Element {
  return <Invitation lang="en" />;
}
