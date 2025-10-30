import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Check,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  UtensilsCrossed,
  Wine,
} from "lucide-react";

const navigation = [
  { name: "Services", href: "#services" },
  { name: "Menus", href: "#menus" },
  { name: "Events", href: "#events" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

const services = [
  {
    title: "Signature Weddings",
    description:
      "Custom multi-course menus, impeccable timing, and white-glove service for an unforgettable celebration.",
    icon: Sparkles,
  },
  {
    title: "Corporate Experiences",
    description:
      "Executive breakfasts, plated lunches, and gala dinners designed to impress clients and colleagues alike.",
    icon: CalendarDays,
  },
  {
    title: "Social Celebrations",
    description:
      "From milestone birthdays to intimate dinners, we build warm, welcoming gatherings that feel effortless.",
    icon: Wine,
  },
];

const menuHighlights = [
  {
    category: "Harvest Hors d’Oeuvres",
    items: [
      "Seared scallop spoons with pear gastrique",
      "Charred squash tartlets with whipped chèvre",
      "Crispy duck confit buns with fig mostarda",
    ],
  },
  {
    category: "Seasonal Entrées",
    items: [
      "Miso-brushed halibut, black garlic glaze, citrus fennel",
      "Rosemary lamb duet with wild mushroom farrotto",
      "Smoked beet wellington, truffle jus, potato pave",
    ],
  },
  {
    category: "Late-Night Indulgences",
    items: [
      "Hand-rolled truffle arancini with lemon aioli",
      "Mini wagyu sliders with caramelized onion jam",
      "Lavender crème brûlée shooters",
    ],
  },
];

const eventPackages = [
  {
    name: "Gathering Tasting",
    price: "Starting at $95 per guest",
    features: [
      "Passed hors d’oeuvres & artisan grazing table",
      "Three seasonal chef-curated courses",
      "Full-service staff & event captain",
      "Tabletop styling and candlelight",
    ],
  },
  {
    name: "Black Tie Affair",
    price: "Starting at $145 per guest",
    features: [
      "Custom menu design with executive chef",
      "Wine pairings & craft cocktail program",
      "Dedicated culinary action stations",
      "Luxury rentals & premium linens",
    ],
  },
  {
    name: "Weekday Corporate Social",
    price: "Starting at $75 per guest",
    features: [
      "Chef-driven breakfast, lunch or reception",
      "Branded menu design & styling",
      "On-site concierge coordinator",
      "Dietary accommodations guaranteed",
    ],
  },
];

const testimonials = [
  {
    quote:
      "Every detail was flawless—the food drew gasps at every course and the service team felt like part of our family. Guests are still raving months later.",
    name: "Amelia & Jordan",
    event: "Napa Valley Vineyard Wedding",
  },
  {
    quote:
      "They transformed a product launch into an immersive experience. The menu mirrored our brand story and the execution was simply unmatched.",
    name: "Rafael Mendes",
    event: "Global Tech Summit",
  },
  {
    quote:
      "Savory & Sage anticipated needs we didn't even know we had. Their team crafted magic from concept to clean-up with total grace.",
    name: "Priya Patel",
    event: "50th Anniversary Celebration",
  },
];

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
    alt: "Plated gourmet dish with microgreens",
  },
  {
    src: "https://images.unsplash.com/photo-1559339352-11d035aa65de",
    alt: "Catering team preparing dishes in an open kitchen",
  },
  {
    src: "https://images.unsplash.com/photo-1525253086316-d0c936c814f8",
    alt: "Elegant outdoor reception with long tables and string lights",
  },
  {
    src: "https://images.unsplash.com/photo-1521017432531-fbd92d768814",
    alt: "Dessert trio displayed on a slate platter",
  },
  {
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
    alt: "Seasonal salad plated with edible flowers",
  },
  {
    src: "https://images.unsplash.com/photo-1543353071-10c8ba85a904",
    alt: "Signature cocktails arranged on a bar",
  },
];

const processSteps = [
  {
    title: "Discover",
    description:
      "Collaborate with our culinary director to translate your story, tastes, and traditions into a bespoke event blueprint.",
  },
  {
    title: "Design",
    description:
      "Experience curated tastings, mood boards, and service choreography that harmonize menus with atmosphere and logistics.",
  },
  {
    title: "Delight",
    description:
      "Relax as our hospitality team handles every detail—our service captains oversee flawless execution start to finish.",
  },
];

export default function Home() {
  return (
    <div className="bg-amber-50 text-stone-900">
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-amber-100 via-orange-100 to-rose-100" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.4),transparent_55%)]" />
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-10">
          <Link href="/" className="text-xl font-semibold tracking-tight">
            Savory & Sage
          </Link>
          <div className="hidden gap-8 text-sm font-medium uppercase tracking-wide md:flex">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="transition-colors hover:text-orange-600"
              >
                {item.name}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full bg-stone-900 px-6 py-3 text-sm font-medium text-amber-50 transition hover:bg-orange-700 md:flex"
          >
            <UtensilsCrossed className="h-4 w-4" />
            Plan Your Event
          </a>
        </nav>

        <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-24 pt-10 md:grid-cols-[1.1fr_0.9fr] md:pb-32 md:pt-16">
          <div className="space-y-8">
            <span className="inline-flex items-center gap-2 rounded-full bg-stone-900/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-stone-700">
              Elevated catering for unforgettable gatherings
            </span>
            <h1 className="text-4xl font-semibold tracking-tight text-stone-950 sm:text-5xl md:text-6xl">
              Thoughtfully crafted menus. Seamless hospitality.
            </h1>
            <p className="max-w-xl text-lg text-stone-700 md:text-xl">
              We partner with you to design culinary experiences that capture
              your story. From intimate tastings to grand celebrations, our team
              handles every detail with poise, creativity, and heart.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href="#contact"
                className="flex items-center justify-center gap-2 rounded-full bg-stone-900 px-6 py-3 text-sm font-semibold text-amber-50 transition hover:bg-orange-600"
              >
                Schedule a Tasting
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#menus"
                className="flex items-center justify-center gap-2 rounded-full border border-stone-900 px-6 py-3 text-sm font-semibold text-stone-900 transition hover:border-orange-600 hover:text-orange-600"
              >
                Explore Menus
              </a>
            </div>
            <dl className="grid gap-6 sm:grid-cols-3">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-stone-600">
                  Events served
                </dt>
                <dd className="text-3xl font-semibold text-stone-950">650+</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-stone-600">
                  Seasonal ingredients
                </dt>
                <dd className="text-3xl font-semibold text-stone-950">Local & sustainable</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-stone-600">
                  Guest satisfaction
                </dt>
                <dd className="text-3xl font-semibold text-stone-950">4.9 / 5</dd>
              </div>
            </dl>
          </div>
          <div className="relative">
            <div className="absolute -left-8 top-6 -z-10 h-80 w-80 rounded-full bg-orange-200 blur-3xl md:h-96 md:w-96" />
            <div className="rounded-3xl border border-white/40 bg-white/30 p-4 shadow-xl shadow-rose-200/40 backdrop-blur">
              <Image
                src="https://images.unsplash.com/photo-1499028344343-cd173ffc68a9"
                alt="Chef plating dishes during an event"
                width={720}
                height={900}
                className="h-96 w-full rounded-2xl object-cover md:h-[28rem]"
                priority
              />
              <div className="mt-5 space-y-3 rounded-2xl bg-white/80 p-5 text-sm text-stone-700 shadow-sm">
                <div className="flex items-center gap-3 text-stone-900">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-500/15 text-orange-700">
                    <UtensilsCrossed className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold">Chef-led culinary team</p>
                    <p className="text-xs text-stone-500">
                      Sustainable, seasonal, and locally sourced
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-500/15 text-orange-700">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <p className="text-xs leading-relaxed text-stone-600">
                    “Savory & Sage brings warmth, artistry, and joy to every table they
                    touch.”
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </header>

      <main className="bg-white">
        <section
          id="services"
          className="mx-auto max-w-6xl space-y-10 px-6 pb-24 pt-28"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="space-y-4">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-600">
                Services
              </span>
              <h2 className="text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl">
                Tailored hospitality for every milestone
              </h2>
            </div>
            <p className="max-w-2xl text-base text-stone-600">
              From curated menus to polished service teams, our event specialists
              craft experiences that align with your vision, venue, and guest list.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className="rounded-3xl border border-stone-100 bg-gradient-to-br from-orange-50 via-white to-amber-50 p-8 shadow-lg shadow-orange-100/30 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <service.icon className="mb-6 h-8 w-8 text-orange-600" />
                <h3 className="text-xl font-semibold text-stone-950">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm text-stone-600">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section
          id="menus"
          className="relative overflow-hidden bg-stone-900 py-28 text-amber-50"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.15),transparent_65%)]" />
          <div className="relative mx-auto flex max-w-6xl flex-col gap-12 px-6 md:flex-row md:items-start">
            <div className="md:w-1/3">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-200">
                Menus
              </span>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                Seasonal storytelling through food
              </h2>
              <p className="mt-4 text-sm text-amber-200">
                Embrace the flavors of Northern California with produce-forward
                dishes, sustainably sourced proteins, and artful plating that
                invites conversation.
              </p>
              <div className="mt-8 flex items-center gap-4 text-sm">
                <Image
                  src="https://images.unsplash.com/photo-1515003197210-e0cd71810b5f"
                  alt="Chef sprinkling garnish"
                  width={64}
                  height={64}
                  className="h-16 w-16 rounded-full object-cover"
                />
                <p className="italic text-amber-200">
                  “We design every bite to balance texture, temperature, and tempo for
                  an unforgettable meal.”
                </p>
              </div>
            </div>
            <div className="grid flex-1 gap-6 sm:grid-cols-2">
              {menuHighlights.map((menu) => (
                <div
                  key={menu.category}
                  className="rounded-3xl border border-white/10 bg-white/5 p-7 shadow-lg shadow-black/30 backdrop-blur"
                >
                  <h3 className="text-lg font-semibold">{menu.category}</h3>
                  <ul className="mt-4 space-y-3 text-sm text-amber-100">
                    {menu.items.map((item) => (
                      <li key={item} className="flex gap-3">
                        <Check className="mt-1 h-4 w-4 flex-shrink-0 text-orange-300" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="events"
          className="mx-auto max-w-6xl space-y-14 px-6 py-24 md:py-28"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-600">
                Event packages
              </span>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl">
                Flexible packages, bespoke finishes
              </h2>
            </div>
            <p className="max-w-2xl text-sm text-stone-600">
              We create a unique proposal for every event. Use these signature
              packages as inspiration—our planners refine each detail to match your
              guest count, venue, and service style.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {eventPackages.map((pkg) => (
              <div
                key={pkg.name}
                className="flex h-full flex-col rounded-3xl border border-stone-100 bg-white p-8 shadow-lg shadow-amber-100/40 transition hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl"
              >
                <h3 className="text-xl font-semibold text-stone-950">
                  {pkg.name}
                </h3>
                <p className="mt-2 text-sm font-medium text-orange-600">
                  {pkg.price}
                </p>
                <ul className="mt-6 flex flex-1 flex-col gap-3 text-sm text-stone-600">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex gap-2">
                      <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-orange-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className="mt-8 inline-flex items-center justify-center gap-2 rounded-full border border-stone-900 px-5 py-3 text-sm font-semibold text-stone-900 transition hover:border-orange-600 hover:text-orange-600"
                >
                  Begin Planning
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            ))}
          </div>
        </section>

        <section
          id="about"
          className="bg-amber-50/60 py-24 md:py-28"
        >
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-[0.7fr_1fr]">
            <div className="relative h-[28rem] overflow-hidden rounded-3xl border border-amber-200 bg-amber-100">
              <Image
                src="https://images.unsplash.com/photo-1447933601403-0c6688de566e"
                alt="Chef arranging flowers on banquet table"
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
              <div className="absolute bottom-6 left-6 rounded-2xl bg-white/85 p-4 text-sm text-stone-700 shadow-lg">
                <p className="font-semibold text-stone-900">
                  Culinary studio & tasting room
                </p>
                <p className="text-xs text-stone-500">
                  Sonoma, California
                </p>
              </div>
            </div>
            <div className="space-y-6">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-600">
                Our story
              </span>
              <h2 className="text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl">
                Rooted in seasonality, driven by hospitality
              </h2>
              <p className="text-base text-stone-600">
                Founder and executive chef Mara Klein leads a team of culinary artists,
                sommeliers, and event stylists who champion locally sourced
                produce, regenerative farming partners, and thoughtful service
                rituals. Every menu is composed with balance, color, and cadence in
                mind—crafted to spark conversation, connection, and delight.
              </p>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl bg-white p-4 text-center shadow-sm">
                  <p className="text-2xl font-semibold text-stone-950">15+</p>
                  <p className="text-xs uppercase tracking-wide text-stone-500">
                    Years orchestrating events
                  </p>
                </div>
                <div className="rounded-2xl bg-white p-4 text-center shadow-sm">
                  <p className="text-2xl font-semibold text-stone-950">120</p>
                  <p className="text-xs uppercase tracking-wide text-stone-500">
                    Artisans in our partner network
                  </p>
                </div>
                <div className="rounded-2xl bg-white p-4 text-center shadow-sm">
                  <p className="text-2xl font-semibold text-stone-950">Zero</p>
                  <p className="text-xs uppercase tracking-wide text-stone-500">
                    Single-use plastics on-site
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden py-24 md:py-28">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(253,186,116,0.2),transparent_60%)]" />
          <div className="relative mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-[1fr_0.9fr]">
            <div className="space-y-6">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-600">
                Testimonials
              </span>
              <h2 className="text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl">
                Praise from our guests & hosts
              </h2>
              <p className="text-base text-stone-600">
                We build lasting relationships with clients who trust us to deliver
                time and again. From intimate gatherings to large-scale galas, we
                approach every event with relentless attention to detail.
              </p>
              <div className="grid gap-5">
                {testimonials.map((testimonial) => (
                  <blockquote
                    key={testimonial.name}
                    className="rounded-3xl border border-stone-100 bg-white p-6 shadow-lg shadow-amber-100/30"
                  >
                    <p className="text-sm italic text-stone-700">
                      “{testimonial.quote}”
                    </p>
                    <footer className="mt-4 text-xs font-semibold uppercase tracking-wider text-stone-500">
                      {testimonial.name} · {testimonial.event}
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-stone-100 bg-white p-8 shadow-lg shadow-orange-100/40">
              <h3 className="text-xl font-semibold text-stone-950">
                Crafting your event journey
              </h3>
              <p className="mt-3 text-sm text-stone-600">
                Our process is collaborative, transparent, and centered around your
                guests’ experience.
              </p>
              <ul className="mt-8 space-y-5">
                {processSteps.map((step, index) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-500/15 text-sm font-semibold text-orange-600">
                      {index + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-stone-900">{step.title}</p>
                      <p className="text-sm text-stone-600">{step.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-8 rounded-2xl bg-stone-900 px-6 py-5 text-sm text-amber-50">
                <p className="font-semibold text-amber-100">
                  Complimentary consultation
                </p>
                <p className="mt-1 text-amber-200">
                  Share your inspiration board, guest count, and timeline—we’ll craft
                  a curated proposal within 48 hours.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-stone-900 py-24 text-amber-50 md:py-28">
          <div className="mx-auto max-w-6xl space-y-10 px-6">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-200">
              Gallery
            </span>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              A glimpse of the tables we curate
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
              {galleryImages.map((image) => (
                <div
                  key={image.src}
                  className="group relative overflow-hidden rounded-3xl border border-white/10"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={400}
                    height={400}
                    className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 transition group-hover:opacity-100" />
                  <p className="absolute bottom-4 left-4 text-xs uppercase tracking-wide text-amber-200 opacity-0 transition group-hover:opacity-100">
                    {image.alt}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="relative overflow-hidden bg-amber-50 py-24 md:py-28"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(251,191,36,0.25),transparent_55%)]" />
          <div className="relative mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-[1fr_0.9fr]">
            <div className="space-y-6">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-600">
                Connect
              </span>
              <h2 className="text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl">
                Let’s design your next gathering
              </h2>
              <p className="text-sm text-stone-600">
                Share a few details about your event and our planners will reach out
                within one business day with availability and a tailored tasting
                itinerary.
              </p>
              <div className="space-y-4 text-sm text-stone-700">
                <a
                  href="mailto:hello@savoryandsage.com"
                  className="flex items-center gap-3 font-medium hover:text-orange-600"
                >
                  <Mail className="h-4 w-4" />
                  hello@savoryandsage.com
                </a>
                <a
                  href="tel:+17075551234"
                  className="flex items-center gap-3 font-medium hover:text-orange-600"
                >
                  <Phone className="h-4 w-4" />
                  (707) 555-1234
                </a>
                <p className="flex items-start gap-3 font-medium">
                  <MapPin className="mt-1 h-4 w-4 flex-shrink-0" />
                  214 Harvest Lane, Sonoma, CA 95476
                </p>
              </div>
            </div>
            <form
              className="space-y-6 rounded-3xl border border-amber-200 bg-white/80 p-8 shadow-lg shadow-orange-100/40 backdrop-blur"
              action="mailto:hello@savoryandsage.com"
              method="post"
            >
              <div className="grid gap-6 md:grid-cols-2">
                <label className="text-sm font-semibold text-stone-700">
                  Name
                  <input
                    required
                    type="text"
                    name="name"
                    placeholder="First and last name"
                    className="mt-2 w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-900 shadow-sm focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200"
                  />
                </label>
                <label className="text-sm font-semibold text-stone-700">
                  Email
                  <input
                    required
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-900 shadow-sm focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200"
                  />
                </label>
                <label className="text-sm font-semibold text-stone-700">
                  Phone
                  <input
                    type="tel"
                    name="phone"
                    placeholder="(555) 123-4567"
                    className="mt-2 w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-900 shadow-sm focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200"
                  />
                </label>
                <label className="text-sm font-semibold text-stone-700">
                  Event date
                  <input
                    type="date"
                    name="date"
                    className="mt-2 w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-900 shadow-sm focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200"
                  />
                </label>
              </div>
              <label className="text-sm font-semibold text-stone-700">
                Estimated guest count
                <input
                  type="number"
                  min={10}
                  step={5}
                  name="guests"
                  placeholder="150"
                  className="mt-2 w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-900 shadow-sm focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200"
                />
              </label>
              <label className="text-sm font-semibold text-stone-700">
                Event vision
                <textarea
                  name="message"
                  placeholder="Tell us about your menu inspirations, venue, and any special requests."
                  rows={4}
                  className="mt-2 w-full rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-900 shadow-sm focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200"
                />
              </label>
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-stone-900 px-6 py-3 text-sm font-semibold text-amber-50 transition hover:bg-orange-600"
              >
                Submit Inquiry
                <ArrowRight className="h-4 w-4" />
              </button>
              <p className="text-xs text-stone-500">
                We respect your privacy and will only use your information to respond
                to your event inquiry.
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer className="bg-stone-950 py-12 text-amber-100">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 md:flex-row md:items-start md:justify-between">
          <div className="space-y-4">
            <p className="text-lg font-semibold">Savory & Sage Catering</p>
            <p className="max-w-sm text-sm text-amber-200">
              Full-service catering and experiential design for weddings, corporate
              events, and celebrations across Northern California wine country.
            </p>
            <div className="flex gap-4 text-sm text-amber-300">
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white"
              >
                Instagram
              </a>
              <a
                href="https://www.pinterest.com"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white"
              >
                Pinterest
              </a>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white"
              >
                LinkedIn
              </a>
            </div>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            <div className="space-y-3 text-sm text-amber-200">
              <p className="font-semibold uppercase tracking-wide text-amber-100">
                Services
              </p>
              <a href="#services" className="block hover:text-white">
                Culinary design
              </a>
              <a href="#services" className="block hover:text-white">
                Beverage programs
              </a>
              <a href="#services" className="block hover:text-white">
                Staffing & rentals
              </a>
              <a href="#services" className="block hover:text-white">
                Event styling
              </a>
            </div>
            <div className="space-y-3 text-sm text-amber-200">
              <p className="font-semibold uppercase tracking-wide text-amber-100">
                Visit
              </p>
              <p>214 Harvest Lane</p>
              <p>Sonoma, CA 95476</p>
              <p className="mt-4 text-xs text-amber-400">
                Tastings available by appointment only.
              </p>
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs uppercase tracking-[0.3em] text-amber-500">
          © {new Date().getFullYear()} Savory & Sage. Crafted with care in Sonoma.
        </div>
      </footer>
    </div>
  );
}
