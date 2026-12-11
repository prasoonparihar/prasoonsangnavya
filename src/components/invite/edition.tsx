import { createContext, useContext } from "react";

import { COPY } from "@/lib/copy";
import type { Copy } from "@/lib/copy";
import { WEDDING } from "@/lib/wedding";
import type { Lang, WeddingData } from "@/lib/wedding";

export interface Edition {
  readonly lang: Lang;
  readonly copy: Copy;
  readonly wedding: WeddingData;
}

export function editionFor(lang: Lang): Edition {
  return { lang, copy: COPY[lang], wedding: WEDDING[lang] };
}

export const EditionContext = createContext<Edition>(editionFor("en"));

export function useEdition(): Edition {
  return useContext(EditionContext);
}
