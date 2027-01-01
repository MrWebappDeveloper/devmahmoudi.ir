"use client";

import {useLocale} from "next-intl";
import {usePathname, useRouter} from "@/i18n/navigation";
import {Languages} from "lucide-react";

export function LocaleSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const nextLocale = locale === "en" ? "fa" : "en";

  return (
    <button
      className="locale-switcher"
      onClick={() => router.replace(pathname, {locale: nextLocale})}
      aria-label={locale === "en" ? "Switch to Persian" : "Switch to English"}
    >
      <Languages size={15} strokeWidth={1.8} />
      <span>{nextLocale.toUpperCase()}</span>
    </button>
  );
}
