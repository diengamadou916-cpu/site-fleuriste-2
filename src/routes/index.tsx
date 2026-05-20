import { createFileRoute } from "@tanstack/react-router";
import {
  Phone,
  MapPin,
  Clock,
  Star,
  Flower2,
  Heart,
  Sparkles,
  Truck,
  Leaf,
  Gift,
  CalendarHeart,
  ArrowRight,
  Mail,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import heroBouquet from "@/assets/hero-bouquet.jpg";
import whyUsImg from "@/assets/why-us.jpg";
import gWedding from "@/assets/gallery-wedding.jpg";
import gLavender from "@/assets/gallery-lavender.jpg";
import gShop from "@/assets/gallery-shop.jpg";
import gHands from "@/assets/gallery-hands.jpg";
import gDeuil from "@/assets/gallery-deuil.jpg";
import gPlants from "@/assets/gallery-plants.jpg";
import gMixed from "@/assets/gallery-mixed.jpg";

const PHONE = "01 48 29 30 28";
const PHONE_TEL = "tel:+33148293028";
const ADDRESS = "33 Av. Paul Vaillant Couturier, 93240 Stains";
const MAPS = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(ADDRESS);

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Un Petit R Fleuri — Fleuriste à Stains | Bouquets, Mariage, Deuil" },
      {
        name: "description",
        content:
          "Fleuriste artisan à Stains (93). Bouquets sur mesure, mariage, deuil, plantes et livraison locale. 4,5★ · 160 avis. Commandez au 01 48 29 30 28.",
      },
      { property: "og:title", content: "Un Petit R Fleuri — Fleuriste à Stains" },
      {
        property: "og:description",
        content:
          "Compositions florales fraîches livrées à Stains. Bouquets sur mesure, mariage, deuil, événementiel.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Florist",
          name: "Un Petit R Fleuri",
          image: "/og.jpg",
          telephone: "+33148293028",
          address: {
            "@type": "PostalAddress",
            streetAddress: "33 Av. Paul Vaillant Couturier",
            postalCode: "93240",
            addressLocality: "Stains",
            addressCountry: "FR",
          },
          aggregateRating: { "@type": "AggregateRating", ratingValue: "4.5", reviewCount: "160" },
          openingHoursSpecification: [
            { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "09:00", closes: "13:00" },
            { "@type": "OpeningHoursSpecification", dayOfWeek: ["Tuesday", "Thursday", "Friday", "Saturday"], opens: "09:00", closes: "19:00" },
            { "@type": "OpeningHoursSpecification", dayOfWeek: "Wednesday", opens: "09:00", closes: "17:00" },
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <Services />
      <WhyUs />
      <Gallery />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}

/* ---------------- Navbar ---------------- */
function Navbar() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-background/75 border-b border-border/60">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 font-display text-xl">
          <Flower2 className="size-5 text-primary" />
          <span>Un Petit <em className="text-primary not-italic">R</em> Fleuri</span>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <a href="#services" className="hover:text-foreground transition">Services</a>
          <a href="#pourquoi" className="hover:text-foreground transition">Pourquoi nous</a>
          <a href="#galerie" className="hover:text-foreground transition">Galerie</a>
          <a href="#faq" className="hover:text-foreground transition">FAQ</a>
        </nav>
        <Button asChild size="sm" className="rounded-full">
          <a href={PHONE_TEL}><Phone className="size-4" /> Appeler</a>
        </Button>
      </div>
    </header>
  );
}

/* ---------------- Hero ---------------- */
function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        className="absolute inset-0 -z-10"
        style={{ background: "var(--gradient-hero)" }}
      />
      <div className="absolute -top-32 -right-32 size-[480px] rounded-full blur-3xl opacity-60"
        style={{ background: "radial-gradient(circle, var(--blush-deep), transparent 70%)" }} />
      <div className="absolute -bottom-40 -left-40 size-[520px] rounded-full blur-3xl opacity-50"
        style={{ background: "radial-gradient(circle, var(--lavender), transparent 70%)" }} />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-16 pb-24 lg:pt-24 lg:pb-32 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full bg-card/70 backdrop-blur px-4 py-1.5 text-xs font-medium border border-border shadow-sm">
            <Star className="size-3.5 fill-primary text-primary" />
            <span>4,5/5 · 160 avis Google</span>
            <span className="text-muted-foreground">· Fleuriste à Stains</span>
          </div>

          <h1 className="mt-6 font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.02] tracking-tight">
            L'art floral, <em className="text-primary">cueilli</em> avec soin
            <span className="block text-muted-foreground/90 text-3xl sm:text-4xl lg:text-5xl mt-3">
              pour vos plus beaux instants.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base sm:text-lg text-muted-foreground leading-relaxed">
            Bouquets sur mesure, mariages, hommages et plantes vivantes — composés chaque
            matin avec des fleurs fraîches du marché, au cœur de Stains.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="rounded-full px-6">
              <a href="#contact">Commander un bouquet <ArrowRight className="size-4" /></a>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full px-6">
              <a href={PHONE_TEL}><Phone className="size-4" /> {PHONE}</a>
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
            <Stat value="15+" label="Ans à Stains" />
            <Stat value="4,5★" label="160 avis" />
            <Stat value="J+0" label="Livraison" />
          </div>
        </div>

        <div className="lg:col-span-5">
          <img
            src={heroBouquet}
            alt="Bouquet de fleurs fraîches roses et lavande"
            width={800}
            height={1000}
            className="rounded-3xl w-full h-auto object-cover aspect-[4/5]"
            style={{ boxShadow: "var(--shadow-petal)" }}
          />
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-display text-3xl text-foreground">{value}</div>
      <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{label}</div>
    </div>
  );
}

/* ---------------- Services ---------------- */
const services = [
  { icon: Flower2, title: "Bouquets sur mesure", desc: "Compositions uniques selon vos couleurs, votre budget et la saison." },
  { icon: CalendarHeart, title: "Mariage", desc: "Bouquet de mariée, boutonnières, centres de table et arches florales." },
  { icon: Heart, title: "Hommage & deuil", desc: "Gerbes, couronnes et coussins réalisés avec délicatesse et discrétion." },
  { icon: Sparkles, title: "Événementiel", desc: "Décor floral pour entreprises, baptêmes, anniversaires et soirées." },
  { icon: Leaf, title: "Plantes d'intérieur", desc: "Plantes vivantes, cache-pots et conseils d'entretien personnalisés." },
  { icon: Truck, title: "Livraison locale", desc: "Livraison rapide à Stains et alentours, même le jour-même." },
];

function Services() {
  return (
    <section id="services" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead
          eyebrow="Nos services"
          title="Une fleur pour chaque émotion"
          desc="Du bouquet du quotidien à la décoration florale d'un grand événement, nous façonnons des compositions sur mesure."
        />
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s) => (
            <div
              key={s.title}
              className="group relative rounded-2xl border border-border bg-card p-7 transition hover:-translate-y-1 hover:shadow-[var(--shadow-soft)]"
            >
              <div className="size-12 rounded-xl bg-secondary flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition">
                <s.icon className="size-5" />
              </div>
              <h3 className="font-display text-2xl mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionHead({ eyebrow, title, desc }: { eyebrow: string; title: string; desc?: string }) {
  return (
    <div className="max-w-2xl">
      <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-primary">
        <span className="h-px w-8 bg-primary" /> {eyebrow}
      </div>
      <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05]">{title}</h2>
      {desc && <p className="mt-5 text-muted-foreground text-base sm:text-lg leading-relaxed">{desc}</p>}
    </div>
  );
}

/* ---------------- Why Us ---------------- */
const pillars = [
  { icon: Star, title: "4,5/5 · 160 avis", desc: "Une réputation construite sur la confiance de nos clients fidèles." },
  { icon: Flower2, title: "Fleurs fraîches chaque matin", desc: "Sélection rigoureuse au marché de Rungis et chez les producteurs locaux." },
  { icon: Heart, title: "Artisan à Stains", desc: "Une équipe passionnée installée au cœur du 93, à votre écoute." },
  { icon: Truck, title: "Livraison rapide", desc: "Commande le matin, livraison le jour-même dans Stains et alentours." },
];

function WhyUs() {
  return (
    <section id="pourquoi" className="py-24 lg:py-32 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-5 order-2 lg:order-1">
          <div className="relative">
            <img
              src={whyUsImg}
              alt="Florist arranging blush and lavender event arrangement"
              width={1200}
              height={1400}
              loading="lazy"
              className="rounded-3xl w-full h-auto object-cover aspect-[4/5]"
              style={{ boxShadow: "var(--shadow-petal)" }}
            />
            <div className="absolute -bottom-6 -right-6 rounded-2xl bg-card border border-border p-5 shadow-lg max-w-[220px] hidden sm:block">
              <div className="flex items-center gap-1 text-primary">
                {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="size-4 fill-current" />)}
              </div>
              <p className="text-sm mt-2 font-medium">« Toujours sublime, et un accueil adorable. »</p>
              <p className="text-xs text-muted-foreground mt-1">— Cliente Google</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 order-1 lg:order-2">
          <SectionHead
            eyebrow="Pourquoi nous"
            title="Le geste juste, la fleur juste"
            desc="Depuis plus de quinze ans, nous mettons la même exigence artisanale dans chaque composition — qu'elle soit pour un anniversaire ou un grand événement."
          />
          <div className="mt-10 grid sm:grid-cols-2 gap-6">
            {pillars.map((p) => (
              <div key={p.title} className="flex gap-4">
                <div className="size-11 shrink-0 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                  <p.icon className="size-5" />
                </div>
                <div>
                  <h3 className="font-medium text-base">{p.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Gallery ---------------- */
const galleryItems = [
  { src: gWedding, alt: "Bouquet de mariée roses et pivoines", span: "row-span-2" },
  { src: gShop, alt: "Boutique fleuriste à Stains", span: "" },
  { src: gLavender, alt: "Arrangement lavande dans vase en verre", span: "" },
  { src: gMixed, alt: "Bouquet coloré dahlias et lisianthus", span: "" },
  { src: gHands, alt: "Bouquet rose tenu à la main", span: "row-span-2" },
  { src: gDeuil, alt: "Composition hommage lys blancs", span: "" },
  { src: gPlants, alt: "Plantes vertes d'intérieur", span: "" },
];

function Gallery() {
  return (
    <section id="galerie" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead
            eyebrow="Galerie"
            title="Quelques unes de nos créations"
            desc="Un aperçu de notre univers — bouquets du jour, mariages, hommages, plantes."
          />
          <Button asChild variant="outline" className="rounded-full">
            <a href={PHONE_TEL}><Phone className="size-4" /> Nous appeler</a>
          </Button>
        </div>

        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 auto-rows-[180px] sm:auto-rows-[220px] gap-3 sm:gap-4">
          {galleryItems.map((g, i) => (
            <div
              key={i}
              className={`relative overflow-hidden rounded-2xl bg-secondary group ${g.span}`}
            >
              <img
                src={g.src}
                alt={g.alt}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
const faqs = [
  {
    q: "Livrez-vous à domicile ?",
    a: "Oui, nous livrons à Stains et dans les communes voisines (Pierrefitte, Saint-Denis, Saint-Ouen, Épinay...). Les commandes passées avant 14h peuvent être livrées le jour-même selon disponibilité.",
  },
  {
    q: "Quels sont vos délais pour un bouquet personnalisé ?",
    a: "Un bouquet sur mesure peut être préparé en quelques heures. Pour les compositions plus importantes (mariage, événement), nous recommandons de réserver au moins 2 semaines à l'avance.",
  },
  {
    q: "Réalisez-vous les décors de mariage ?",
    a: "Absolument. Nous proposons des prestations complètes : bouquet de la mariée, boutonnières, centres de table, arches florales et installation sur le lieu de réception.",
  },
  {
    q: "Comment commander à distance ?",
    a: "Appelez-nous au " + PHONE + " ou passez directement en boutique. Nous validons ensemble la composition, le budget et la livraison, puis vous réglez par téléphone ou en boutique.",
  },
  {
    q: "Quels moyens de paiement acceptez-vous ?",
    a: "Carte bancaire, espèces, chèque et tickets cadeaux acceptés en boutique. Paiement à distance par carte également possible.",
  },
  {
    q: "Quels sont vos horaires d'ouverture ?",
    a: "Mardi, jeudi, vendredi et samedi : 9h–19h. Mercredi : 9h–17h. Dimanche : 9h–13h. Fermé le lundi.",
  },
];

function FAQ() {
  return (
    <section id="faq" className="py-24 lg:py-32 bg-secondary/40">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <SectionHead eyebrow="FAQ" title="Vos questions, nos réponses" />
        <Accordion type="single" collapsible className="mt-10">
          {faqs.map((f, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="border-b border-border last:border-none"
            >
              <AccordionTrigger className="font-display text-lg sm:text-xl py-5 text-left hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base leading-relaxed pr-6">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

/* ---------------- Final CTA ---------------- */
function FinalCTA() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div
          className="relative overflow-hidden rounded-[2rem] p-10 sm:p-16 lg:p-20 text-center"
          style={{ background: "var(--gradient-cta)" }}
        >
          <Sparkles className="absolute top-8 left-8 size-6 text-primary-foreground/40" />
          <Flower2 className="absolute bottom-8 right-10 size-8 text-primary-foreground/40" />
          <Gift className="absolute top-12 right-1/4 size-5 text-primary-foreground/30 hidden sm:block" />

          <p className="text-primary-foreground/80 uppercase text-xs tracking-[0.25em]">
            Prêt à offrir des fleurs ?
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-7xl text-primary-foreground mt-4 leading-tight">
            Commandez votre bouquet
            <span className="block italic">aujourd'hui.</span>
          </h2>
          <p className="mt-6 text-primary-foreground/90 text-base sm:text-lg max-w-xl mx-auto">
            Un appel suffit. Nous composons votre bouquet selon vos goûts et vous le livrons
            avec soin.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg" variant="secondary" className="rounded-full px-7">
              <a href={PHONE_TEL}><Phone className="size-4" /> {PHONE}</a>
            </Button>
          <Button asChild size="lg" variant="outline" className="rounded-full px-7 bg-transparent border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
            <a href={MAPS} target="_blank" rel="noreferrer"><MapPin className="size-4" /> Itinéraire</a>
          </Button>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-primary-foreground/85 text-sm">
            <span className="inline-flex items-center gap-2"><MapPin className="size-4" /> 33 Av. Paul Vaillant Couturier, Stains</span>
            <span className="inline-flex items-center gap-2"><Clock className="size-4" /> Mar–Sam 9h–19h</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */
const hours = [
  ["Lundi", "Fermé"],
  ["Mardi", "9h – 19h"],
  ["Mercredi", "9h – 17h"],
  ["Jeudi", "9h – 19h"],
  ["Vendredi", "9h – 19h"],
  ["Samedi", "9h – 19h"],
  ["Dimanche", "9h – 13h"],
];

function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 grid md:grid-cols-3 gap-12">
        <div>
          <div className="flex items-center gap-2 font-display text-2xl">
            <Flower2 className="size-5 text-primary" />
            Un Petit <em className="text-primary not-italic">R</em> Fleuri
          </div>
          <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-sm">
            Votre fleuriste artisan à Stains. Compositions fraîches, sur mesure, livrées avec soin.
          </p>
          <div className="mt-5 flex items-center gap-1 text-primary">
            {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="size-4 fill-current" />)}
            <span className="ml-2 text-sm text-muted-foreground">4,5 · 160 avis</span>
          </div>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-wider text-muted-foreground">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <MapPin className="size-4 mt-0.5 text-primary shrink-0" />
              <a href={MAPS} target="_blank" rel="noreferrer" className="hover:underline">{ADDRESS}</a>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="size-4 text-primary" />
              <a href={PHONE_TEL} className="hover:underline">{PHONE}</a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="size-4 text-primary" />
              <a href="mailto:contact@unpetitrfleuri.fr" className="hover:underline">contact@unpetitrfleuri.fr</a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-wider text-muted-foreground">Horaires</h4>
          <ul className="mt-4 space-y-1.5 text-sm">
            {hours.map(([d, h]) => (
              <li key={d} className="flex justify-between gap-4">
                <span className="text-muted-foreground">{d}</span>
                <span className="font-medium">{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-6 flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Un Petit R Fleuri — Tous droits réservés.</p>
          <p>Fleuriste à Stains, Seine-Saint-Denis (93).</p>
        </div>
      </div>
    </footer>
  );
}
