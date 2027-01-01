import {getTranslations} from "next-intl/server";
import {getContent} from "@/lib/content";
import {Header, Footer, SocialLinks} from "@/components/site-shell";
import {HeroVisual} from "@/components/hero-visual";
import {Reveal} from "@/components/reveal";
import {ArrowUpRight, ArrowRight, Sparkles, Terminal, Network, BookOpen, MoveUpRight} from "lucide-react";

export default async function HomePage({params}: {params: Promise<{locale: "en" | "fa"}>}) {
  const {locale} = await params;
  const t = await getTranslations({locale});
  const content = getContent();
  const projects = content.projects;
  const articles = content.articles;

  return (
    <main id="top" lang={locale} dir={locale === "fa" ? "rtl" : "ltr"} className={locale === "fa" ? "font-fa" : undefined}>
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <div className="container">
        <Header locale={locale} />
        <section className="hero">
          <div className="hero-copy">
            <Reveal><div className="eyebrow"><span className="eyebrow-line" />{t("hero.eyebrow")}</div></Reveal>
            <Reveal delay={0.08}><h1>{t("hero.firstLine")}<br/><span>{t("hero.secondLine")}</span></h1></Reveal>
            <Reveal delay={0.16}><p className="hero-lead">{t("hero.description")}</p></Reveal>
            <Reveal delay={0.24}>
              <div className="hero-cta">
                <a className="button button-primary" href="#work">{t("hero.cta")} <ArrowUpRight size={16}/></a>
                <a className="text-link" href="#about">{t("hero.secondary")} <ArrowRight size={15}/></a>
              </div>
            </Reveal>
            <Reveal delay={0.3}><div className="hero-meta"><span>01 / 04</span><span className="meta-rule"/><span>{t("hero.location")}</span></div></Reveal>
          </div>
          <Reveal delay={0.2} className="hero-art-wrap"><HeroVisual label={t("hero.visualLabel")}/></Reveal>
          <a className="scroll-cue" href="#about"><span>{t("hero.scroll")}</span><div className="scroll-line"/></a>
        </section>

        <section className="intro-section section-grid" id="about">
          <Reveal><div className="section-index">01 <span>—</span> {t("about.kicker")}</div></Reveal>
          <Reveal className="intro-content" delay={0.08}>
            <h2>{t("about.title")} <span>{t("about.titleAccent")}</span></h2>
            <p className="intro-text">{t("about.body")}</p>
            <div className="principles">
              <div><Terminal size={19}/><strong>{t("about.principleOne")}</strong><span>{t("about.principleOneText")}</span></div>
              <div><Network size={19}/><strong>{t("about.principleTwo")}</strong><span>{t("about.principleTwoText")}</span></div>
              <div><Sparkles size={19}/><strong>{t("about.principleThree")}</strong><span>{t("about.principleThreeText")}</span></div>
            </div>
          </Reveal>
        </section>

        <section className="work-section" id="work">
          <Reveal className="section-heading">
            <div><div className="section-index">02 <span>—</span> {t("work.kicker")}</div><h2>{t("work.title")} <span>{t("work.titleAccent")}</span></h2></div>
            <p>{t("work.description")}</p>
          </Reveal>
          <div className="project-list">
            {projects.map((project, index) => (
              <Reveal key={project.id} delay={index * 0.08}>
                <article className="project-card">
                  <div className="project-number">0{index + 1}</div>
                  <div className="project-main">
                    <div className="project-topline"><span>{project.category}</span><span>{project.year}</span></div>
                    <h3>{project.name}</h3><p>{project.description}</p>
                    <div className="tag-list">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  </div>
                  <div className="project-link">{project.featured ? <span className="featured-label"><Sparkles size={13}/> {t("work.featured")}</span> : <span>{t("work.selected")}</span>}<MoveUpRight size={20}/></div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="writing-section" id="writing">
          <Reveal className="section-heading">
            <div><div className="section-index">03 <span>—</span> {t("writing.kicker")}</div><h2>{t("writing.title")} <span>{t("writing.titleAccent")}</span></h2></div>
            <p>{t("writing.description")}</p>
          </Reveal>
          <div className="article-grid">
            {articles.map((article, index) => (
              <Reveal key={article.id} delay={index * 0.09}>
                <article className="article-card">
                  <div className="article-meta"><span>{article.date}</span><span>{article.readTime}</span></div>
                  <div className="article-icon"><BookOpen size={19}/></div>
                  <h3>{article.title}</h3><p>{article.excerpt}</p>
                  <div className="article-bottom"><div className="tag-list">{article.tags.map(tag => <span key={tag}>{tag}</span>)}</div><ArrowUpRight size={18}/></div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <Reveal>
            <div className="section-index">04 <span>—</span> {t("contact.kicker")}</div>
            <div className="contact-inner"><div><h2>{t("contact.title")}<br/><span>{t("contact.titleAccent")}</span></h2><p>{t("contact.description")}</p></div><a className="contact-button" href="mailto:hello@devmahmoudi.com"><span>{t("contact.button")}</span><ArrowUpRight size={25}/></a></div>
            <div className="contact-bottom"><SocialLinks/><span>{t("contact.note")}</span></div>
          </Reveal>
        </section>
        <Footer locale={locale} />
      </div>
    </main>
  );
}
