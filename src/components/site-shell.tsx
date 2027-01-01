import {getTranslations} from "next-intl/server";
import {Github, Linkedin, Mail, ArrowUpRight} from "lucide-react";
import {LocaleSwitcher} from "./locale-switcher";
import {Link} from "@/i18n/navigation";

export async function Header({locale}: {locale: "en" | "fa"}) {
  const t = await getTranslations({locale, namespace: "nav"});
  return (
    <header className="site-header">
      <Link href="/" className="wordmark"><span className="wordmark-mark">M.</span><span>MAHDI MAHMOUDI</span></Link>
      <nav className="desktop-nav">
        <a href="#about">{t("about")}</a>
        <a href="#work">{t("work")}</a>
        <a href="#writing">{t("writing")}</a>
        <a href="#contact">{t("contact")}</a>
      </nav>
      <div className="header-actions"><LocaleSwitcher /><a className="availability" href="#contact"><span />{t("available")}</a></div>
    </header>
  );
}

export async function Footer({locale}: {locale: "en" | "fa"}) {
  const t = await getTranslations({locale, namespace: "footer"});
  return (
    <footer className="site-footer">
      <span>© {new Date().getFullYear()} Mahdi Mahmoudi</span>
      <span>{t("made")}</span>
      <a href="#top" className="back-top">{t("top")} <ArrowUpRight size={14}/></a>
    </footer>
  );
}

export function SocialLinks() {
  return (
    <div className="social-links">
      <a href="https://github.com/devmahmoudi" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a>
      <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a>
      <a href="mailto:hello@devmahmoudi.com" aria-label="Email"><Mail size={17}/></a>
    </div>
  );
}
