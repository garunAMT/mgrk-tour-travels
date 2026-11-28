import {
  BadgeCheck,
  BedDouble,
  Briefcase,
  Building2,
  Clock4,
  GraduationCap,
  HeartHandshake,
  Landmark,
  Mail,
  MapPin,
  Phone,
  Receipt,
  ShieldCheck,
  Sparkles,
  Users,
  Utensils,
} from "lucide-react";

import { SiteHeader } from "@/components/site/site-header";
import { EnquiryForm } from "@/components/site/enquiry-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const STATS = [
  { value: "24 hrs", label: "Turnaround on every quote" },
  { value: "10+", label: "Rooms is all it takes for group rates" },
  { value: "₹0", label: "Booking or consultation fee" },
  { value: "1", label: "Coordinator and one invoice per event" },
];

const EVENTS = [
  {
    icon: HeartHandshake,
    title: "Weddings & Receptions",
    body: "Room blocks for the baraat, banquet halls, haldi lawns and suites for the couple — negotiated as one package.",
    tags: ["Room blocks", "Banquets", "Guest desk"],
  },
  {
    icon: Briefcase,
    title: "Corporate Offsites",
    body: "Resorts with meeting rooms, AV, team-building space and single-window billing your finance team will accept.",
    tags: ["Meeting rooms", "GST invoice", "AV setup"],
  },
  {
    icon: Building2,
    title: "Conferences & MICE",
    body: "Multi-hotel inventory around the venue, delegate rate codes and a shuttle plan for 100–2,000 attendees.",
    tags: ["Rate codes", "Shuttles", "Delegate desk"],
  },
  {
    icon: Landmark,
    title: "Pilgrimage Groups",
    body: "Dharamshala-to-4-star options near the temple, early check-ins for night arrivals and pure-veg kitchens.",
    tags: ["Near temple", "Pure veg", "Early check-in"],
  },
  {
    icon: GraduationCap,
    title: "School & College Trips",
    body: "Verified safe properties, dorm-style rooms, teacher rooms on the same floor and chaperone-friendly rules.",
    tags: ["Verified stays", "Dorms", "Meal plans"],
  },
  {
    icon: Users,
    title: "Family Reunions",
    body: "Whole-villa and connected-room bookings so three generations stay together without splitting across hotels.",
    tags: ["Villas", "Connected rooms", "Kids-friendly"],
  },
];

const BENEFITS = [
  {
    icon: Receipt,
    title: "Group rates, not list prices",
    body: "We negotiate directly with the hotel on your behalf, so a bulk booking is priced as one deal instead of a stack of retail bookings.",
  },
  {
    icon: ShieldCheck,
    title: "Flexible hold & release",
    body: "Block rooms early, release unsold ones up to the cut-off date, and pay only for what your group uses.",
  },
  {
    icon: Clock4,
    title: "One coordinator, start to finish",
    body: "You deal with one person, not a call centre. The same coordinator handles the hotel, the rooming list and the day-of changes.",
  },
  {
    icon: Utensils,
    title: "Food, transfers & extras",
    body: "Menus, airport transfers, local sightseeing and décor coordinated with the hotel on a single invoice.",
  },
];

const DESTINATIONS = [
  { city: "Udaipur", note: "Palace & lakeside wedding resorts" },
  { city: "Goa", note: "Beach resorts for offsites" },
  { city: "Jaipur", note: "Heritage havelis & banquets" },
  { city: "Rishikesh", note: "Riverside camps & retreats" },
  { city: "Varanasi", note: "Pilgrimage group stays" },
  { city: "Shillong", note: "Hill-station group tours" },
  { city: "Kochi", note: "Backwater conference venues" },
  { city: "Jim Corbett", note: "Forest resorts for retreats" },
];

const PROCESS = [
  {
    step: "01",
    title: "Tell us the brief",
    body: "Dates, city, headcount, budget band and what the event needs — banquet, meeting room or just rooms.",
  },
  {
    step: "02",
    title: "Get 3–5 options",
    body: "A shortlist with photos, per-room rates, inclusions and distance from your venue, within 24 hours.",
  },
  {
    step: "03",
    title: "Block the rooms",
    body: "We hold inventory on a token amount, lock the rate in writing and share the cancellation cut-off.",
  },
  {
    step: "04",
    title: "Relax on event day",
    body: "Rooming list shared with the hotel, your coordinator on call, one consolidated invoice at checkout.",
  },
];

const COMMITMENTS = [
  {
    title: "Everything in writing, before you pay",
    body: "Rate per room, what is included, the cancellation cut-off and the hotel's own confirmation — on email, before any token amount changes hands.",
  },
  {
    title: "Payment goes to the hotel, not into a black box",
    body: "You pay the property on its own invoice wherever possible. Our earnings come from the hotel's agent commission, so you are never paying us a markup.",
  },
  {
    title: "A reachable phone number",
    body: "We are new and we know it. That is exactly why the number on this page is answered by the person handling your booking, event day included.",
  },
];

const FAQS = [
  {
    q: "How many rooms count as a group booking?",
    a: "Ten rooms or more, and hotels will quote group rates. Below that we still help, but the discount is smaller and the hold window shorter.",
  },
  {
    q: "You are a new company — why book through you?",
    a: "Because the hotel pays our commission, not you, and every term is on email before you pay anything. If our quote does not beat what you find yourself, book it yourself — we will still tell you so.",
  },
  {
    q: "How far in advance should we book?",
    a: "For peak wedding season (November–February) and long weekends, 3–4 months ahead. For corporate offsites, 4–6 weeks is usually enough.",
  },
  {
    q: "What is the cancellation policy?",
    a: "It follows the hotel's group contract, which we share in writing before you pay anything. Most properties allow free release of unsold rooms up to 21–30 days before check-in.",
  },
  {
    q: "Do you handle food, transport and décor too?",
    a: "Yes. Banquet menus, airport and inter-city transfers, sightseeing and décor vendors can all be bundled into the same booking and invoice.",
  },
  {
    q: "Do we get a GST invoice?",
    a: "Always. One consolidated GST invoice covering rooms and add-ons, issued in your company or family name as required.",
  },
  {
    q: "Which cities do you cover?",
    a: "Any Indian city. For the destinations listed on this page we already have hotels we quote from; anywhere else, we source and shortlist properties for your dates and send you the options.",
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main id="top" className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60rem_40rem_at_15%_-10%,color-mix(in_oklab,var(--primary)_18%,transparent),transparent),radial-gradient(45rem_30rem_at_95%_10%,color-mix(in_oklab,var(--accent)_22%,transparent),transparent)]"
          />
          <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14 lg:py-24">
            <div>
              <Badge variant="secondary" className="gap-1.5">
                <Sparkles className="size-3.5" aria-hidden />
                Now taking bookings · New group travel desk
              </Badge>
              <h1 className="mt-5 text-pretty text-3xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
                Hotels for your event,{" "}
                <span className="text-primary">booked and handled</span> end to end.
              </h1>
              <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                MGRK Tour &amp; Travels blocks rooms, banquet halls and transfers for
                weddings, corporate offsites, conferences, pilgrimages and group tours
                across India — at negotiated group rates, on one invoice.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button
                  nativeButton={false}
                  render={<a href="#enquire" />}
                  size="lg"
                  className="h-12 px-6 text-base"
                >
                  Get hotel options in 24 hrs
                </Button>
                <Button
                  nativeButton={false}
                  render={<a href="tel:+919415881040" />}
                  size="lg"
                  variant="outline"
                  className="h-12 px-6 text-base"
                >
                  <Phone className="size-4" aria-hidden />
                  Talk to an event desk
                </Button>
              </div>

              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-muted-foreground">
                {[
                  "No booking fee",
                  "Free room-block holds",
                  "Single GST invoice",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <BadgeCheck className="size-4 text-primary" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:pl-4">
              <div className="rounded-2xl border border-border bg-card p-5 shadow-lg shadow-primary/5 sm:p-6">
                <div className="mb-5 flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
                    <BedDouble className="size-5" aria-hidden />
                  </span>
                  <div>
                    <p className="text-base font-semibold leading-tight">
                      Check group availability
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Tell us the basics — we do the hotel hunting.
                    </p>
                  </div>
                </div>
                <EnquiryForm />
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="border-b border-border bg-secondary/40">
          <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 lg:grid-cols-4 lg:py-12">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Events */}
        <section id="events" className="scroll-mt-20">
          <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                What we book for
              </p>
              <h2 className="mt-3 text-pretty text-2xl font-semibold tracking-tight sm:text-4xl">
                Every kind of event needs a different kind of hotel
              </h2>
              <p className="mt-4 text-muted-foreground">
                We match the property to the occasion — not just the cheapest rate on a
                booking site.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {EVENTS.map((event) => (
                <Card
                  key={event.title}
                  className="h-full transition-shadow hover:shadow-md"
                >
                  <CardHeader>
                    <span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
                      <event.icon className="size-5" aria-hidden />
                    </span>
                    <CardTitle className="mt-3 text-lg">{event.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-4">
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {event.body}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {event.tags.map((tag) => (
                        <Badge key={tag} variant="outline" className="font-normal">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Why us */}
        <section id="why-us" className="scroll-mt-20 border-y border-border bg-secondary/40">
          <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:py-24">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                Why MGRK
              </p>
              <h2 className="mt-3 text-pretty text-2xl font-semibold tracking-tight sm:text-4xl">
                A travel desk for your event, without the agency markup
              </h2>
              <p className="mt-4 text-muted-foreground">
                Booking 40 rooms is not 40 separate bookings. We are a new travel desk,
                so your event gets the founder&rsquo;s own attention — the hotel contract, the
                rooming list and the day-of changes, so your guests only ever see a smooth
                check-in.
              </p>
              <Button
                nativeButton={false}
                render={<a href="#enquire" />}
                variant="outline"
                className="mt-7 h-11 px-5"
              >
                Start with a free quote
              </Button>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {BENEFITS.map((benefit) => (
                <div
                  key={benefit.title}
                  className="rounded-2xl border border-border bg-card p-5"
                >
                  <span className="grid size-10 place-items-center rounded-lg bg-accent/25 text-accent-foreground">
                    <benefit.icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="mt-3.5 text-base font-semibold">{benefit.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {benefit.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Destinations */}
        <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-pretty text-2xl font-semibold tracking-tight sm:text-3xl">
              Destinations we book in
            </h2>
            <p className="text-sm text-muted-foreground">
              Any other Indian city on request.
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DESTINATIONS.map((destination) => (
              <div
                key={destination.city}
                className="flex items-start gap-3 rounded-xl border border-border bg-card p-4"
              >
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                <div>
                  <p className="text-sm font-semibold">{destination.city}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {destination.note}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Process */}
        <section id="process" className="scroll-mt-20 border-y border-border bg-secondary/40">
          <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                How it works
              </p>
              <h2 className="mt-3 text-pretty text-2xl font-semibold tracking-tight sm:text-4xl">
                Four steps from brief to check-in
              </h2>
            </div>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-border bg-card p-5"
                >
                  <span className="text-sm font-semibold tracking-widest text-accent-foreground">
                    {item.step}
                  </span>
                  <h3 className="mt-2 text-base font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Commitments */}
        <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              Straight talk
            </p>
            <h2 className="mt-3 text-pretty text-2xl font-semibold tracking-tight sm:text-4xl">
              We are new — so here is what we put on paper
            </h2>
            <p className="mt-4 text-muted-foreground">
              MGRK Tour &amp; Travels is a newly launched group travel desk. We have no
              decade of reviews to show you yet, so we compete on terms you can check
              before committing a rupee.
            </p>
          </div>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {COMMITMENTS.map((item) => (
              <Card key={item.title} className="h-full">
                <CardContent className="flex h-full flex-col gap-3">
                  <span className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary">
                    <BadgeCheck className="size-5" aria-hidden />
                  </span>
                  <h3 className="text-base font-semibold">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.body}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-20 border-y border-border bg-secondary/40">
          <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-24">
            <div>
              <h2 className="text-pretty text-2xl font-semibold tracking-tight sm:text-4xl">
                Frequently asked
              </h2>
              <p className="mt-4 text-sm text-muted-foreground">
                Something not covered here? Call the event desk and ask directly.
              </p>
            </div>
            <Accordion className="w-full">
              {FAQS.map((faq, index) => (
                <AccordionItem key={faq.q} value={`item-${index}`}>
                  <AccordionTrigger className="text-left text-base">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* Enquire */}
        <section id="enquire" className="scroll-mt-20">
          <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-24">
            <div>
              <h2 className="text-pretty text-2xl font-semibold tracking-tight sm:text-4xl">
                Tell us about your event
              </h2>
              <p className="mt-4 text-muted-foreground">
                Share the dates and headcount. You will get a shortlist of hotels with
                rates and inclusions within 24 hours — no obligation.
              </p>

              <div className="mt-8 grid gap-4 text-sm">
                <a
                  href="tel:+919415881040"
                  className="flex items-center gap-3 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Phone className="size-4 text-primary" aria-hidden />
                  +91 94158 81040
                </a>
                <a
                  href="mailto:mgrktravels@gmail.com"
                  className="flex items-center gap-3 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Mail className="size-4 text-primary" aria-hidden />
                  mgrktravels@gmail.com
                </a>
                <p className="flex items-start gap-3 text-muted-foreground">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                  Events desk open Mon–Sat, 9:30 am – 8:00 pm IST
                </p>
              </div>
            </div>

            <EnquiryForm variant="card" withMessage />
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-secondary/40">
        <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-base font-semibold tracking-tight">
                MGRK Tour &amp; Travels
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Hotel booking &amp; group stays for events across the world.
              </p>
            </div>
            <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <a href="#events" className="hover:text-foreground">
                Events
              </a>
              <a href="#why-us" className="hover:text-foreground">
                Why Us
              </a>
              <a href="#process" className="hover:text-foreground">
                How It Works
              </a>
              <a href="#faq" className="hover:text-foreground">
                FAQ
              </a>
              <a href="#enquire" className="hover:text-foreground">
                Contact
              </a>
            </nav>
          </div>
          <Separator className="my-6" />
          <p className="text-xs text-muted-foreground">
            © 2026 MGRK Tour &amp; Travels. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
