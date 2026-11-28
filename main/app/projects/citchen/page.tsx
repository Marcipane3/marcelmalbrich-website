import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  meta,
  hero,
  heroStats,
  origin,
  product,
  buildReplay,
  costs,
  operatingModel,
  learnings,
  proof,
  credits,
  cta,
} from "@/content/citchen";
import { BuildReplay } from "@/components/BuildReplay";

// A folder inside app/projects/ becomes a sub-page: this file is /projects/citchen.
// All text comes from content/citchen.ts.

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
};

const eyebrowClass =
  "uppercase text-[length:var(--text-xs)] font-semibold tracking-[var(--ls-eyebrow)] text-[var(--text-accent)]";
const focusClass =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--teal)]";
const primaryBtn = `inline-flex items-center gap-2 rounded-[var(--radius-sm)] bg-brand px-5 py-3 font-semibold text-[var(--on-brand)] [box-shadow:var(--shadow-brand)] hover:bg-brand-hover transition-colors duration-[180ms] ${focusClass}`;
const secondaryBtn = `inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--ink)] px-5 py-3 font-semibold text-ink hover:bg-[var(--ink)] hover:text-[var(--text-on-dark)] transition-colors duration-[180ms] ${focusClass}`;
const cardClass = "bg-surface border border-line rounded-[var(--radius-lg)] [box-shadow:var(--shadow-sm)]";

/** Links starting with "http" open in a new tab; internal links use Next's Link. */
function SmartLink({ href, className, children }: { href: string; className: string; children: React.ReactNode }) {
  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
        <span aria-hidden="true">↗</span>
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
      <span aria-hidden="true">→</span>
    </Link>
  );
}

function SectionHeader({ id, eyebrow, title, intro }: { id: string; eyebrow: string; title: string; intro?: string }) {
  return (
    <header className="max-w-[var(--container-sm)]">
      <p className={eyebrowClass}>{eyebrow}</p>
      <h2 id={id} className="mt-2 text-[length:var(--display-xs)] md:text-[length:var(--display-sm)] text-ink">
        {title}
      </h2>
      {intro && <p className="mt-3 text-[length:var(--text-lg)] text-ink-soft max-w-[54ch]">{intro}</p>}
    </header>
  );
}

const whoStyles = {
  me: "bg-[var(--teal-deep)] text-[var(--on-brand)]",
  agent: "bg-surface-sunk text-ink",
  ci: "bg-surface-sunk text-ink",
} as const;

export default function CitchenCaseStudy() {
  return (
    <div className="mx-auto px-4 md:px-12 max-w-[1120px] py-12 md:py-16">
      <nav aria-label="Breadcrumb" className="text-[length:var(--text-sm)] text-ink-soft">
        <Link href="/projects" className={`hover:text-[var(--teal-deep)] hover:underline underline-offset-4 rounded-sm ${focusClass}`}>
          <span aria-hidden="true">← </span>All projects
        </Link>
      </nav>

      {/* Hero */}
      <section className="mt-6">
        <p className={`${eyebrowClass} flex items-center gap-3`}>
          <span aria-hidden="true" className="h-0.5 w-6 bg-brand" />
          {hero.eyebrow}
        </p>
        <h1 className="mt-4 max-w-[22ch] text-[length:var(--display-sm)] md:text-[length:var(--display-lg)] text-ink">
          {hero.headline} <em className="italic text-[var(--teal-deep)]">{hero.headlineAccent}</em>
        </h1>
        <p className="mt-5 text-[length:var(--text-lg)] text-ink-soft max-w-[58ch]">{hero.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <SmartLink href={hero.primaryCta.href} className={primaryBtn}>
            {hero.primaryCta.label}
          </SmartLink>
          <SmartLink href={hero.secondaryCta.href} className={secondaryBtn}>
            {hero.secondaryCta.label}
          </SmartLink>
        </div>

        <dl className="mt-12 pt-8 border-t border-line grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          {heroStats.map((stat) => (
            <div key={stat.label}>
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block font-serif text-[length:var(--display-2xs)] md:text-[length:var(--display-xs)] text-ink">
                  {stat.value}
                </span>
                <span className="block mt-1 text-[length:var(--text-sm)] text-ink-soft">{stat.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Origin */}
      <section aria-labelledby="origin-title" className="mt-16 md:mt-24">
        <SectionHeader id="origin-title" eyebrow={origin.eyebrow} title={origin.title} />
        <ol className="mt-8 max-w-[var(--container-sm)] flex flex-col gap-5">
          {origin.steps.map((step, i) => (
            <li key={step} className="grid grid-cols-[2.5rem_1fr] gap-4">
              <span
                aria-hidden="true"
                className="grid size-10 place-items-center rounded-full bg-brand-tint font-serif font-semibold text-[var(--text-accent)]"
              >
                {i + 1}
              </span>
              <p className="pt-1.5 text-ink-soft">{step}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 max-w-[var(--container-sm)] font-serif italic text-[length:var(--display-2xs)] text-ink">
          {origin.closing}
        </p>
      </section>

      {/* Product */}
      <section aria-labelledby="product-title" className="mt-16 md:mt-24">
        <SectionHeader id="product-title" eyebrow={product.eyebrow} title={product.title} intro={product.intro} />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className={`${cardClass} p-6 md:p-8`}>
            <h3 className="text-[length:var(--text-lg)] text-ink mb-3">Features</h3>
            <ul className="list-disc pl-5 space-y-2 marker:text-[var(--teal)]">
              {product.features.map((f) => (
                <li key={f} className="text-ink-soft">
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-6">
            <div className={`${cardClass} p-6 md:p-8`}>
              <h3 className="text-[length:var(--text-lg)] text-ink mb-3">{product.usage.title}</h3>
              <p className="text-ink-soft">{product.usage.text}</p>
            </div>
            <div className="rounded-[var(--radius-lg)] bg-surface-sunk p-6 md:p-8">
              <p className="text-ink-soft">{product.honesty}</p>
              <p className="mt-3 text-[length:var(--text-sm)] text-ink-soft">{product.status}</p>
            </div>
          </div>
        </div>
      <ul className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {product.screens.map((screen) => (
            <li key={screen.src}>
              <figure>
                <Image
                  src={screen.src}
                  alt={screen.alt}
                  width={screen.width}
                  height={screen.height}
                  sizes="(min-width: 640px) 30vw, 100vw"
                  className="w-full h-auto rounded-[var(--radius-lg)] border border-line [box-shadow:var(--shadow-md)]"
                />
                <figcaption className="mt-3 text-[length:var(--text-sm)] text-ink-soft">{screen.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      {/* Watch it build */}
      <section aria-labelledby="replay-title" className="mt-16 md:mt-24">
        <SectionHeader id="replay-title" eyebrow={buildReplay.eyebrow} title={buildReplay.title} intro={buildReplay.intro} />
        <div className="mt-8 max-w-[var(--container-sm)]">
          <BuildReplay scenes={buildReplay.scenes} label={buildReplay.label} />
        </div>
      </section>

      {/* Costs */}
      <section
        aria-labelledby="costs-title"
        className="mt-16 md:mt-24 rounded-[var(--radius-xl)] p-8 md:p-12 text-[var(--text-on-dark)] [box-shadow:var(--shadow-md)]"
        style={{ background: "linear-gradient(150deg, var(--slate), var(--slate-deep) 55%, var(--ink))" }}
      >
        <p className="uppercase text-[length:var(--text-xs)] font-semibold tracking-[var(--ls-eyebrow)] text-[var(--teal-soft)]">
          {costs.eyebrow}
        </p>
        <h2 id="costs-title" className="mt-2 max-w-[24ch] text-[length:var(--display-xs)] md:text-[length:var(--display-sm)]">
          {costs.title}
        </h2>
        <dl className="mt-8 grid gap-6 sm:grid-cols-3">
          {costs.items.map((item) => (
            <div key={item.label} className="border-t border-white/20 pt-4">
              <dt className="sr-only">{item.label}</dt>
              <dd>
                <span className="block font-serif text-[length:var(--display-xs)]">{item.value}</span>
                <span className="block mt-1 text-[length:var(--text-sm)] text-white/80">{item.label}</span>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 max-w-[60ch] text-[length:var(--text-lg)]">{costs.message}</p>
        <p className="mt-4 text-[length:var(--text-xs)] text-white/70">{costs.footnote}</p>
      </section>

      {/* Operating model */}
      <section aria-labelledby="model-title" className="mt-16 md:mt-24">
        <SectionHeader id="model-title" eyebrow={operatingModel.eyebrow} title={operatingModel.title} intro={operatingModel.intro} />

        <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {operatingModel.steps.map((step, i) => (
            <li
              key={step.title}
              className={[
                "relative flex flex-col p-4 rounded-[var(--radius-md)] border",
                step.who === "me" ? "border-[var(--teal)] bg-brand-tint" : "border-line bg-surface",
              ].join(" ")}
            >
              <span className="text-[length:var(--text-xs)] font-semibold text-ink-mute">Step {i + 1}</span>
              <span
                className={`mt-2 self-start rounded-[var(--radius-pill)] px-2.5 py-0.5 text-[length:var(--text-xs)] font-semibold ${whoStyles[step.who]}`}
              >
                {step.whoLabel}
              </span>
              <span className="mt-3 font-serif text-[length:var(--text-lg)] text-ink leading-[var(--lh-snug)]">
                {step.title}
              </span>
              <span className="mt-2 text-[length:var(--text-sm)] text-ink-soft">{step.text}</span>
            </li>
          ))}
        </ol>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className={`${cardClass} p-6 md:p-8`}>
            <h3 className="text-[length:var(--text-lg)] text-ink mb-3">{operatingModel.myJobs.title}</h3>
            <ol className="list-decimal pl-5 space-y-2 marker:text-[var(--teal-deep)] marker:font-semibold">
              {operatingModel.myJobs.items.map((item) => (
                <li key={item} className="text-ink-soft">
                  {item}
                </li>
              ))}
            </ol>
          </div>
          <div className={`${cardClass} p-6 md:p-8`}>
            <h3 className="text-[length:var(--text-lg)] text-ink mb-3">{operatingModel.guardrails.title}</h3>
            <ul className="list-disc pl-5 space-y-2 marker:text-[var(--teal)]">
              {operatingModel.guardrails.items.map((item) => (
                <li key={item} className="text-ink-soft">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Learnings */}
      <section aria-labelledby="learnings-title" className="mt-16 md:mt-24">
        <SectionHeader id="learnings-title" eyebrow={learnings.eyebrow} title={learnings.title} intro={learnings.intro} />
        <ol className="mt-8 grid gap-6 md:grid-cols-2">
          {learnings.items.map((item, i) => (
            <li key={item.title} className={`${cardClass} p-6 md:p-8`}>
              <span className="font-serif text-[length:var(--display-2xs)] text-[var(--teal-deep)]" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-[length:var(--text-lg)] text-ink">{item.title}</h3>
              <p className="mt-2 text-ink-soft">{item.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Proof line + credits */}
      <section aria-label="Facts and thanks" className="mt-16 md:mt-24 pt-8 border-t border-line grid gap-8 md:grid-cols-2">
        <div>
          <p className="text-[length:var(--text-sm)] text-ink-soft">
            {proof.items.join(" · ")}
          </p>
          <p className="mt-1 text-[length:var(--text-xs)] text-ink-mute">As of {proof.asOf}</p>
        </div>
        <div>
          <h2 className="text-[length:var(--text-lg)] text-ink">{credits.title}</h2>
          <ul className="mt-2 space-y-1">
            {credits.items.map((item) => (
              <li key={item} className="text-[length:var(--text-sm)] text-ink-soft">
                {item}
              </li>
            ))}
          </ul>
          <figure className="mt-4 border-l-2 border-[var(--teal)] pl-4">
            <blockquote className="font-serif italic text-[length:var(--text-lg)] text-ink">
              “{credits.quote.text}”
            </blockquote>
            <figcaption className="mt-1 text-[length:var(--text-xs)] text-ink-soft">— {credits.quote.author}</figcaption>
          </figure>
        </div>
      </section>

      {/* Call to action */}
      <section className="mt-12 md:mt-16 rounded-[var(--radius-lg)] bg-[var(--surface-dark)] p-8 md:p-12 text-[var(--text-on-dark)] [box-shadow:var(--shadow-md)] flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <h2 className="text-[length:var(--display-xs)] md:text-[length:var(--display-sm)] max-w-[22ch]">
            {cta.headline} <em className="italic text-[var(--teal-soft)]">{cta.headlineAccent}</em>
          </h2>
          <p className="mt-3 max-w-[48ch] text-white/80">{cta.text}</p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <SmartLink
            href={cta.primary.href}
            className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] bg-brand px-5 py-3 font-semibold text-[var(--on-brand)] hover:bg-brand-hover transition-colors duration-[180ms] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--teal-soft)]"
          >
            {cta.primary.label}
          </SmartLink>
          <SmartLink
            href={cta.secondary.href}
            className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] border border-white/70 px-5 py-3 font-semibold text-[var(--text-on-dark)] hover:bg-white hover:text-ink transition-colors duration-[180ms] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--teal-soft)]"
          >
            {cta.secondary.label}
          </SmartLink>
        </div>
      </section>
    </div>
  );
}
