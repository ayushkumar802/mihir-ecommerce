import Image from "next/image";
import { StoreProvider } from "@/components/StoreContext";
import { SiteHeader } from "@/components/SiteHeader";
import { HeroActions } from "@/components/HeroActions";
import { CollectionGrid } from "@/components/CollectionGrid";
import { SpacesCarousel } from "@/components/SpacesCarousel";
import { NewsletterForm } from "@/components/NewsletterForm";
import { CartDrawer } from "@/components/CartDrawer";
import { QuickViewDialog } from "@/components/QuickViewDialog";
import { ScrollEffectsClient } from "@/components/ScrollEffectsClient";
import {
  COLLECTOR_REVIEWS,
  CRAFT_PILLARS,
  HERO_PRODUCT_ID,
  PRODUCTS,
  formatCurrency,
} from "@/data/catalog";

export default function HomePage() {
  const heroProduct =
    PRODUCTS.find((p) => p.id === HERO_PRODUCT_ID) ?? PRODUCTS[0];

  return (
    <StoreProvider>
      <SiteHeader />

      <main className="flex-1">
        {/* Hero Flagship Section */}
        <section className="pt-8 pb-16 sm:pt-14 sm:pb-24 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#EDE8DF] border border-[rgba(23,21,19,0.1)]">
                <span className="w-2 h-2 rounded-full bg-[#9B4426]" />
                <span className="font-specs text-[11px] uppercase tracking-[0.14em] text-[#524B43]">
                  Edition 01 · Now Shipping
                </span>
              </div>

              <h1
                id="main-content"
                tabIndex={-1}
                className="font-editorial text-5xl sm:text-6xl lg:text-[4.25rem] font-medium leading-[1.02] tracking-[-0.025em] text-[#171513] focus:outline-none"
              >
                Sculptural sound for calm{" "}
                <em className="italic font-normal text-[#9B4426]">
                  architecture.
                </em>
              </h1>

              <p className="text-base sm:text-lg text-[#524B43] leading-relaxed max-w-lg">
                Introducing <strong className="font-semibold text-[#171513]">{heroProduct.name}</strong>: a 240W bi-amplified wireless instrument milled from solid Italian travertine and brushed warm bronze.
              </p>

              <HeroActions />

              <dl className="grid grid-cols-3 gap-4 pt-6 border-t border-[rgba(23,21,19,0.12)]">
                <div>
                  <dt className="font-specs text-[11px] uppercase tracking-[0.12em] text-[#6C645A]">
                    Enclosure
                  </dt>
                  <dd className="text-sm font-medium text-[#171513] mt-1">
                    Honed Travertine
                  </dd>
                </div>
                <div>
                  <dt className="font-specs text-[11px] uppercase tracking-[0.12em] text-[#6C645A]">
                    Home Trial
                  </dt>
                  <dd className="text-sm font-medium text-[#171513] mt-1">
                    30 Nights Free
                  </dd>
                </div>
                <div>
                  <dt className="font-specs text-[11px] uppercase tracking-[0.12em] text-[#6C645A]">
                    Warranty
                  </dt>
                  <dd className="text-sm font-medium text-[#171513] mt-1">
                    5 Years Modular
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-7">
              <figure className="relative rounded-[2rem] overflow-hidden bg-[#EDE8DF] border border-[rgba(23,21,19,0.1)] shadow-[0_28px_70px_-30px_rgba(23,21,19,0.3)]">
                <Image
                  src={heroProduct.image}
                  alt={heroProduct.imageAlt}
                  width={1400}
                  height={788}
                  priority
                  fetchPriority="high"
                  className="w-full h-auto aspect-[16/10] object-cover block"
                />
                <figcaption className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 bg-[#FFFDF9]/90 backdrop-blur-md border-t border-[rgba(23,21,19,0.08)]">
                  <span className="text-xs font-medium text-[#171513]">
                    {heroProduct.name} — Brushed Bronze &amp; Travertine
                  </span>
                  <span className="font-specs text-xs text-[#524B43]">
                    {formatCurrency(heroProduct.price)} · {heroProduct.leadTime}
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* Press & Atelier Credibility Strip */}
        <section
          aria-label="Design press recognition"
          className="border-y border-[rgba(23,21,19,0.1)] bg-[#FFFDF9]/70 py-7 px-4 sm:px-6 lg:px-10"
        >
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-6">
            <p className="font-specs text-[11px] uppercase tracking-[0.16em] text-[#6C645A]">
              Recognized in
            </p>
            <ul className="flex flex-wrap items-center gap-x-10 gap-y-3 list-none m-0 p-0 font-editorial text-xl sm:text-2xl text-[#524B43]">
              <li>Architectural Digest</li>
              <li>Wallpaper*</li>
              <li>Monocle</li>
              <li>Dezeen</li>
              <li>Kinfolk</li>
            </ul>
          </div>
        </section>

        {/* Filterable Product Collection */}
        <CollectionGrid />

        {/* Materiality & Craftsmanship Story */}
        <section
          id="craft"
          className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto"
        >
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-28">
              <p className="font-specs text-xs uppercase tracking-[0.16em] text-[#9B4426]">
                Material Discipline
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-medium tracking-[-0.02em] text-[#171513] leading-[1.08]">
                Technology should age like limestone, not plastic.
              </h2>
              <p className="text-base text-[#524B43] leading-relaxed">
                Consumer electronics are engineered for obsolescence. Sōlène
                builds acoustic and luminous instruments with inert stone
                chambers, solid timber plinths, and serviceable modular boards
                designed to remain in your home for decades.
              </p>
            </div>

            <div className="lg:col-span-7 grid gap-5">
              {CRAFT_PILLARS.map((pillar) => (
                <article
                  key={pillar.index}
                  data-reveal
                  className="p-7 sm:p-9 rounded-3xl bg-[#FFFDF9] border border-[rgba(23,21,19,0.1)] flex flex-col sm:flex-row gap-5 sm:gap-8"
                >
                  <span className="font-specs text-sm text-[#9B4426] shrink-0 pt-1">
                    {pillar.index}
                  </span>
                  <div className="space-y-2">
                    <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-[#171513]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#524B43] leading-relaxed">
                      {pillar.body}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Scroll-Snap Architectural Spaces Carousel */}
        <SpacesCarousel />

        {/* Collector Reviews & Guarantees */}
        <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto">
          <div className="max-w-xl space-y-3 mb-12">
            <p className="font-specs text-xs uppercase tracking-[0.16em] text-[#9B4426]">
              Collector Notes
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-medium tracking-[-0.02em] text-[#171513]">
              Heard in private residences.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COLLECTOR_REVIEWS.map((review) => (
              <blockquote
                key={review.author}
                data-reveal
                className="p-7 sm:p-8 rounded-3xl bg-[#FFFDF9] border border-[rgba(23,21,19,0.1)] flex flex-col justify-between gap-6 m-0"
              >
                <p className="font-editorial text-2xl leading-snug text-[#171513]">
                  “{review.quote}”
                </p>
                <footer className="pt-4 border-t border-[rgba(23,21,19,0.08)]">
                  <p className="text-sm font-semibold text-[#171513]">
                    {review.author}
                  </p>
                  <p className="font-specs text-xs text-[#6C645A] mt-0.5">
                    {review.location}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>

        {/* Private Dispatch / Newsletter Section */}
        <section
          id="journal"
          className="py-20 sm:py-24 px-4 sm:px-6 lg:px-10 max-w-7xl mx-auto"
        >
          <div className="rounded-[2rem] bg-[#EDE8DF] border border-[rgba(23,21,19,0.12)] p-8 sm:p-12 lg:p-16 grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <p className="font-specs text-xs uppercase tracking-[0.16em] text-[#9B4426]">
                Private Dispatch
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-medium tracking-[-0.02em] text-[#171513]">
                Early allocation for numbered editions.
              </h2>
              <p className="text-sm sm:text-base text-[#524B43] leading-relaxed max-w-lg">
                Receive quarterly studio notes, acoustic salon invitations in
                Copenhagen and Kyoto, and 48-hour priority access before public
                edition drops.
              </p>
            </div>
            <div className="lg:col-span-6">
              <NewsletterForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#171513] text-[#EDE8DF] py-16 px-4 sm:px-6 lg:px-10 mt-auto">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          <div className="lg:col-span-5 space-y-4">
            <span className="font-editorial text-3xl tracking-[0.18em] uppercase text-[#FFFDF9] block">
              SŌLÈNE
            </span>
            <p className="text-sm text-[#C7BFB3] leading-relaxed max-w-sm">
              Architectural wireless acoustics, ambient lighting, and analog
              vinyl instruments crafted from natural stone, timber, and metal.
            </p>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h2 className="font-specs text-xs uppercase tracking-[0.14em] text-[#C7BFB3]">
              Objects
            </h2>
            <ul className="space-y-2 text-sm list-none m-0 p-0">
              <li>
                <a href="#collection" className="hover:text-white transition-colors">
                  Monolith 01
                </a>
              </li>
              <li>
                <a href="#collection" className="hover:text-white transition-colors">
                  Lumina Orb 02
                </a>
              </li>
              <li>
                <a href="#collection" className="hover:text-white transition-colors">
                  Atelier Arc H1
                </a>
              </li>
              <li>
                <a href="#collection" className="hover:text-white transition-colors">
                  Plinth T-04
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h2 className="font-specs text-xs uppercase tracking-[0.14em] text-[#C7BFB3]">
              Atelier
            </h2>
            <ul className="space-y-2 text-sm list-none m-0 p-0">
              <li>
                <a href="#craft" className="hover:text-white transition-colors">
                  Materiality
                </a>
              </li>
              <li>
                <a href="#spaces" className="hover:text-white transition-colors">
                  Spaces
                </a>
              </li>
              <li>
                <a href="#journal" className="hover:text-white transition-colors">
                  Private Dispatch
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h2 className="font-specs text-xs uppercase tracking-[0.14em] text-[#C7BFB3]">
              Showrooms
            </h2>
            <p className="text-sm text-[#C7BFB3] leading-relaxed">
              Bredgade 45, Copenhagen
              <br />
              Nakagyo-ku, Kyoto
              <br />
              Mercer St, New York
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#9C9488]">
          <p>© 2026 Sōlène Atelier. Crafted for longevity.</p>
          <p className="font-specs">
            30-Day Home Trial · 5-Year Modular Guarantee
          </p>
        </div>
      </footer>

      <QuickViewDialog />
      <CartDrawer />
      <ScrollEffectsClient />
    </StoreProvider>
  );
}
