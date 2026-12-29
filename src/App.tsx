import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { Icons8Icon } from './components/Icons8Icon';
import RotatingText from './components/RotatingText/RotatingText';
import { MenuOrderBuilder } from './components/MenuOrderBuilder';
import {
  CAFE_FAQS,
  CAFE_MENU,
  CAFE_REVIEWS,
  CAFE_SPECIMENS,
  LUCIES_INFO,
} from './data/lucies';

const EASE = [0.16, 1, 0.3, 1] as const;

export function App() {
  const [hoveredDishIdx, setHoveredDishIdx] = useState<number>(0);
  const [activeReviewIdx, setActiveReviewIdx] = useState<number>(0);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useEffect(() => {
    const onScroll = () => {
      const vh = window.innerHeight || 900;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const featuredShowcase = CAFE_MENU.slice(0, 6);
  const activePreview = featuredShowcase[hoveredDishIdx] ?? featuredShowcase[0];
  const activeReview = CAFE_REVIEWS[activeReviewIdx];

  return (
    <div className="min-h-[100svh] bg-[var(--bg)] text-[var(--ink)]">
      <div
        aria-hidden="true"
        className="scroll-progress"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      {/* FULL-BLEED ATMOSPHERIC ESPRESSO HERO (100svh Desktop & Mobile) */}
      <section
        id="top"
        aria-label="Lucie's Cafe and Bistro hero"
        className="relative min-h-[100svh] w-full overflow-hidden bg-[var(--espresso)] text-white"
      >
        <img
          src="/images/upper-terrace-canopy-tables-9ecf6b.jpg"
          alt="Hand-poured latte on Lucie's second-floor open-air balcony overlooking sunlit Malé treetops"
          width={1200}
          height={1600}
          className="cafe-drift absolute inset-0 h-full w-full object-cover object-center"
        />
        <div aria-hidden="true" className="lucies-hero-scrim pointer-events-none absolute inset-0" />

        {/* Overlay header */}
        <header className="relative z-30 w-full px-5 pt-5 pb-4 md:px-10">
          <nav
            aria-label="Primary navigation"
            className="mx-auto flex max-w-[1340px] items-center justify-between gap-4"
          >
            <a href="#top" className="flex shrink-0 items-center gap-2.5 sm:gap-3">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--espresso-panel)] text-white sm:h-10 sm:w-10"
              >
                <Icons8Icon name="coffee" color="e5b963" size={19} />
              </span>
              <span className="whitespace-nowrap text-[15px] font-bold tracking-[-0.03em] text-white sm:text-[length:var(--step-body)]">
                Lucie’s Cafe’ & Bistro
              </span>
            </a>

            <div className="flex items-center gap-3.5 sm:gap-7">
              <a href="#menu" className="nav-link text-[14px] font-semibold text-white/90 hover:text-[var(--espresso-gold)] sm:text-[length:var(--step-small)]">
                Menu
              </a>
              <a
                href="#vibe"
                className="nav-link hidden sm:inline text-[length:var(--step-small)] font-semibold text-white/90 hover:text-[var(--espresso-gold)]"
              >
                Upstairs
              </a>
              <a
                href="#visit"
                className="nav-link hidden sm:inline text-[length:var(--step-small)] font-semibold text-white/90 hover:text-[var(--espresso-gold)]"
              >
                Hours
              </a>
              <a
                href="#menu"
                className="btn-ceramic inline-flex h-10 shrink-0 items-center whitespace-nowrap rounded-full bg-[var(--accent)] px-4 text-[14px] font-semibold text-white sm:px-5 sm:text-[length:var(--step-small)]"
              >
                <span className="hidden sm:inline">Order or book</span>
                <span className="sm:hidden">Order</span>
              </a>
            </div>
          </nav>
        </header>

        {/* Sovereign Hero Stage — Atmospheric Headline + Floating Circular Latte Medallion */}
        <div className="relative z-20 mx-auto flex min-h-[calc(100svh-5rem)] max-w-[1340px] flex-col justify-end px-5 pt-10 pb-8 md:px-10 md:pb-12">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <motion.h1
                initial={{ opacity: 0.92, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: EASE }}
                className="text-[clamp(2.65rem,5.8vw,5.4rem)] font-semibold leading-[0.96] tracking-[-0.04em] text-white"
              >
                Lucie’s Cafe’ & Bistro
              </motion.h1>

              <motion.p
                initial={{ opacity: 0.92, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
                className="mt-5 max-w-[44ch] text-[length:var(--step-lead)] leading-[1.35] text-white/95"
              >
                Dhilbahaaru Magu’s 4.7-rated neighborhood spot for{' '}
                <RotatingText
                  texts={[
                    'African V60 pour-overs.',
                    'fresh berry mojitos.',
                    'midnight brownies & games.',
                  ]}
                  mainClassName="inline-flex font-semibold text-[var(--espresso-gold)] overflow-hidden align-bottom"
                  staggerDuration={0.015}
                  rotationInterval={3200}
                  effect="slide"
                />
              </motion.p>

              <motion.div
                initial={{ opacity: 0.92, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.14, ease: EASE }}
                className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
              >
                <a
                  href="#menu"
                  className="btn-ceramic inline-flex h-13 w-full items-center justify-center gap-2.5 rounded-full bg-[var(--accent)] px-7 text-[length:var(--step-body)] font-semibold text-white sm:w-auto"
                >
                  <Icons8Icon name="bag" color="ffffff" size={18} />
                  Browse menu & order
                  <ArrowDownRight className="h-4 w-4" />
                </a>
                <a
                  href="#visit"
                  className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-[var(--bg)] px-6 text-[length:var(--step-small)] font-semibold text-[var(--ink)] hover:bg-[var(--surface)] tabular-nums sm:w-auto"
                >
                  <Icons8Icon name="clock" color="1d5c5c" size={16} />
                  Open till 00:00 daily
                </a>
              </motion.div>

              <p className="mt-7 text-[length:var(--step-small)] font-medium text-[var(--espresso-muted)] tabular-nums">
                {LUCIES_INFO.established} · 4.7/5 Google Maps (37) · Direct delivery 12:00 to 23:00
              </p>
            </div>

            {/* Desktop Signature Circular Latte Medallion (One Motif) */}
            <div className="hidden lg:col-span-5 lg:flex lg:flex-col lg:items-end">
              <motion.div
                initial={{ opacity: 0.92, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, ease: EASE }}
                className="flex items-center gap-5 rounded-full bg-[var(--espresso)]/90 p-3.5 pr-7"
              >
                <div className="h-28 w-28 shrink-0 overflow-hidden rounded-full bg-[var(--espresso-panel)]">
                  <img
                    src="/images/rosetta-latte-warm-brownie-959061.jpg"
                    alt="Hand-poured rosetta latte art paired with warm chocolate brownie and ice cream at Lucies"
                    width={1067}
                    height={1600}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="max-w-[18ch]">
                  <p className="text-base font-semibold text-white">Hand-poured till midnight</p>
                  <p className="mt-1 text-sm text-[var(--espresso-muted)]">
                    Ground AC bar &amp; 2nd-floor tree-canopy balcony
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <main>

        {/* SECTION 1: SHOWCASE — Index with Live Preview (Signature Bar & Kitchen) */}
        <section
          aria-labelledby="pours-heading"
          className="w-full bg-[var(--espresso)] px-5 py-20 text-white md:px-10 md:py-32"
        >
          <div className="mx-auto max-w-[1340px]">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <motion.h2
                id="pours-heading"
                initial={{ opacity: 0.92, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.5, ease: EASE }}
                className="text-[length:var(--step-head)] font-semibold tracking-[-0.035em] text-white"
              >
                Signature pours & plates
              </motion.h2>
              <p className="text-[length:var(--step-small)] text-[var(--espresso-muted)]">
                Select any row to inspect the bar photo
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-7">
                {featuredShowcase.map((item, idx) => {
                  const active = idx === hoveredDishIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setHoveredDishIdx(idx)}
                      onFocus={() => setHoveredDishIdx(idx)}
                      onClick={() => setHoveredDishIdx(idx)}
                      aria-pressed={active}
                      className={`flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left ${
                        active
                          ? 'bg-[var(--accent)] text-white'
                          : 'bg-[var(--espresso-panel)] text-white hover:bg-[#2c2c29]'
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <span
                          aria-hidden="true"
                          className={`h-3 w-3 shrink-0 rounded-full ${
                            active ? 'bg-[var(--espresso-gold)]' : 'bg-white/40'
                          }`}
                        />
                        <span className="text-[length:var(--step-lead)] font-semibold leading-[1.15]">
                          {item.name}
                        </span>
                      </div>
                      <span className="hidden shrink-0 text-[length:var(--step-small)] font-medium text-[var(--espresso-muted)] sm:inline">
                        {item.tag}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-5">
                <div className="mx-auto aspect-square w-full max-w-[440px] overflow-hidden rounded-full bg-[var(--espresso-panel)]">
                  <img
                    key={activePreview.id}
                    src={activePreview.image}
                    alt={activePreview.alt}
                    width={1200}
                    height={1200}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-5 text-center text-[length:var(--step-body)] text-white">
                  {activePreview.note}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: FEATURES — Specimens on Colour Tiles (Upstairs, Games & Bar) */}
        <section
          id="vibe"
          aria-labelledby="vibe-heading"
          className="w-full bg-[var(--bg)] px-5 py-20 md:px-10 md:py-32"
        >
          <div className="mx-auto max-w-[1340px]">
            <motion.h2
              id="vibe-heading"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="text-[length:var(--step-head)] font-semibold tracking-[-0.035em] text-[var(--ink)]"
            >
              Two stories of Malé charm
            </motion.h2>

            <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
              {CAFE_SPECIMENS.map((spec, idx) => (
                <motion.article
                  key={spec.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE }}
                  style={{ backgroundColor: spec.tileBg, color: spec.tileInk }}
                  className="flex flex-col justify-between p-7 sm:p-8"
                >
                  <div className="mx-auto aspect-square w-full max-w-[300px] overflow-hidden rounded-full">
                    <img
                      src={spec.image}
                      alt={spec.alt}
                      width={1200}
                      height={1200}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="mt-8">
                    <h3 className="text-[length:var(--step-lead)] font-semibold leading-[1.15]">
                      {spec.title}
                    </h3>
                    <p className="mt-3 text-[length:var(--step-body)] leading-[1.5]">
                      {spec.note}
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: INTERACTIVE MENU & ORDER BUILDER */}
        <section
          id="menu"
          aria-labelledby="menu-heading"
          className="w-full bg-[var(--bg)] px-5 py-16 md:px-10 md:py-24"
        >
          <MenuOrderBuilder />
        </section>

        {/* SECTION 4: TESTIMONIAL — Portrait and Offset Quotation */}
        <section
          id="reviews"
          aria-labelledby="reviews-heading"
          className="w-full bg-[var(--surface)] px-5 py-20 md:px-10 md:py-32"
        >
          <div className="mx-auto grid max-w-[1340px] grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="mx-auto aspect-square w-full max-w-[400px] overflow-hidden rounded-full bg-[var(--espresso)]">
                <img
                  src="/images/blueberry-cheesecake-slice-d18940.jpg"
                  alt="Baked blueberry cheesecake slice plated on blue ceramic at Lucies Cafe"
                  width={901}
                  height={901}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <h2
                id="reviews-heading"
                className="text-[length:var(--step-head)] font-semibold tracking-[-0.035em] text-[var(--ink)]"
              >
                Neighborhood regulars
              </h2>

              <motion.blockquote
                key={activeReview.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="mt-7"
              >
                <p className="text-[length:var(--step-lead)] leading-[1.4] text-[var(--ink)]">
                  “{activeReview.quote}”
                </p>
                <footer className="mt-5 text-[length:var(--step-small)] font-semibold text-[var(--accent)]">
                  {activeReview.author} · {activeReview.detail}
                </footer>
              </motion.blockquote>

              <div className="mt-7 flex flex-wrap gap-2.5">
                {CAFE_REVIEWS.map((rev, idx) => (
                  <button
                    key={rev.id}
                    type="button"
                    onClick={() => setActiveReviewIdx(idx)}
                    aria-pressed={activeReviewIdx === idx}
                    className={`cursor-pointer rounded-full px-5 py-2 text-[length:var(--step-small)] font-semibold ${
                      activeReviewIdx === idx
                        ? 'bg-[var(--espresso)] text-white'
                        : 'bg-[var(--bg)] text-[var(--ink)] hover:bg-[var(--surface-deep)]'
                    }`}
                  >
                    {rev.author}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: FAQ — Clean Two-Column Cafe Notes */}
        <section
          id="faq"
          aria-labelledby="faq-heading"
          className="w-full bg-[var(--bg)] px-5 py-20 md:px-10 md:py-28"
        >
          <div className="mx-auto grid max-w-[1340px] grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2
                id="faq-heading"
                className="text-[length:var(--step-head)] font-semibold tracking-[-0.035em] text-[var(--ink)]"
              >
                Good to know
              </h2>
              <p className="mt-4 max-w-[34ch] text-[length:var(--step-body)] text-[var(--ink)]">
                Midnight hours, direct Malé delivery, upstairs seating, and community events.
              </p>
            </div>

            <div className="md:columns-2 md:gap-12 lg:col-span-8">
              {CAFE_FAQS.map((item) => (
                <p
                  key={item.question}
                  className="mb-6 break-inside-avoid text-[length:var(--step-body)] leading-[1.55] text-[var(--ink)]"
                >
                  <strong className="font-semibold text-[var(--ink)]">{item.question}</strong>{' '}
                  {item.answer}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6: VISIT & HOURS */}
        <section
          id="visit"
          aria-labelledby="visit-heading"
          className="w-full bg-[var(--surface)] px-5 py-20 md:px-10 md:py-28"
        >
          <div className="mx-auto grid max-w-[1340px] grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2
                id="visit-heading"
                className="text-[length:var(--step-head)] font-semibold tracking-[-0.035em] text-[var(--ink)]"
              >
                Find us on Dhilbahaaru Magu
              </h2>
              <p className="mt-5 text-[length:var(--step-body)] text-[var(--ink)]">
                {LUCIES_INFO.addressLine1}, {LUCIES_INFO.addressLine2}. Look for our black circular sign, white painted brick, and warm neon wings inside the doorway.
              </p>

              <dl className="mt-7 space-y-2.5 text-[length:var(--step-small)] tabular-nums">
                <div className="flex justify-between gap-4 bg-[var(--bg)] px-5 py-3">
                  <dt className="font-medium text-[var(--muted)]">Saturday to Thursday</dt>
                  <dd className="font-semibold text-[var(--ink)]">09:00 to 00:00</dd>
                </div>
                <div className="flex justify-between gap-4 bg-[var(--bg)] px-5 py-3">
                  <dt className="font-medium text-[var(--muted)]">Friday</dt>
                  <dd className="font-semibold text-[var(--ink)]">17:00 to 00:00</dd>
                </div>
                <div className="flex justify-between gap-4 bg-[var(--bg)] px-5 py-3">
                  <dt className="font-medium text-[var(--muted)]">Direct Malé delivery</dt>
                  <dd className="font-semibold text-[var(--ink)]">12:00 to 23:00</dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/${LUCIES_INFO.whatsappDigits}?text=${encodeURIComponent(
                    "Hello Lucie's Cafe' & Bistro! I would like to reserve a table or order delivery."
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ceramic inline-flex h-13 items-center gap-2 rounded-full bg-[var(--accent)] px-7 text-[length:var(--step-body)] font-semibold text-white"
                >
                  <Icons8Icon name="whatsapp" color="ffffff" size={18} />
                  WhatsApp {LUCIES_INFO.phone}
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${LUCIES_INFO.email}`}
                  className="inline-flex h-13 items-center gap-2 rounded-full bg-[var(--espresso)] px-6 text-[length:var(--step-small)] font-semibold text-white hover:bg-[#2a2a27]"
                >
                  <Icons8Icon name="mail" color="e5b963" size={16} />
                  {LUCIES_INFO.email}
                </a>
              </div>
            </div>

            <div className="flex justify-center lg:col-span-6 lg:justify-end">
              <div className="aspect-[4/5] w-full max-w-[460px] overflow-hidden bg-[var(--espresso)]">
                <img
                  src="/images/lucies-storefront-dhilbahaaru-b92c66.jpg"
                  alt="Lucies Cafe and Bistro two-story white brick storefront on Dhilbahaaru Magu, Male"
                  width={1084}
                  height={1582}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* SECTION 7: FOOTER — The Mark, Built Large */}
      <footer className="bg-[var(--espresso)] px-5 py-20 text-white md:px-10 md:py-24">
        <div className="mx-auto flex max-w-[1340px] flex-col items-center justify-between gap-10 md:flex-row">
          <div className="flex items-center gap-5">
            <div
              aria-hidden="true"
              className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-white text-[var(--espresso)]"
            >
              <span className="text-[20px] font-bold tracking-[-0.04em]">Lucie’s</span>
            </div>
            <div>
              <p className="text-[length:var(--step-lead)] font-semibold text-white">
                {LUCIES_INFO.name}
              </p>
              <p className="mt-1 text-[length:var(--step-small)] text-[var(--espresso-muted)]">
                {LUCIES_INFO.addressLine1}, {LUCIES_INFO.addressLine2} · Est. 2021 ·{' '}
                <a href="https://icons8.com" target="_blank" rel="noreferrer" className="underline hover:text-white">
                  Icons by Icons8
                </a>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-[length:var(--step-small)] font-semibold">
            <a
              href={`https://wa.me/${LUCIES_INFO.whatsappDigits}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[var(--espresso-gold)] hover:text-white"
            >
              <Icons8Icon name="whatsapp" color="e5b963" size={15} />
              WhatsApp {LUCIES_INFO.phone}
            </a>
            <a href={`mailto:${LUCIES_INFO.email}`} className="inline-flex items-center gap-1.5 text-[var(--espresso-muted)] hover:text-white">
              <Icons8Icon name="mail" color="d6d6d2" size={15} />
              {LUCIES_INFO.email}
            </a>
            <a
              href={LUCIES_INFO.instagram}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[var(--espresso-muted)] hover:text-white"
            >
              <Icons8Icon name="coffee" color="d6d6d2" size={15} />
              Instagram {LUCIES_INFO.instagramHandle}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
