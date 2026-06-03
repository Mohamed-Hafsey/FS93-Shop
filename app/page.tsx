import Link from "next/link";
import Image from "next/image";
import { Award, CheckCircle, ShieldCheck, Sparkles, Timer, Wrench, type LucideIcon } from "lucide-react";
import { FAQAccordion } from "@/components/faq-accordion";
import { ProductCard } from "@/components/product-card";
import { RepairServiceCard } from "@/components/repair-service-card";
import { TestimonialCard } from "@/components/testimonial-card";
import { Badge, Card, Section } from "@/components/ui";
import { fallbackProducts, fallbackRepairServices, fallbackSettings, fallbackTestimonials } from "@/lib/fallback-data";
import { prisma } from "@/lib/prisma";
import { safeQuery } from "@/lib/safe-db";
import { whatsappUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [settingsResult, featuredResult, secondHandResult, servicesResult, testimonialsResult] = await Promise.all([
    safeQuery(() => prisma.websiteSetting.findFirst(), fallbackSettings),
    safeQuery(() => prisma.product.findMany({ where: { isFeatured: true }, take: 4, orderBy: { createdAt: "desc" } }), fallbackProducts.filter((product) => product.isFeatured).slice(0, 4)),
    safeQuery(() => prisma.product.findMany({ where: { isSecondHand: true, availability: "Available" }, take: 4, orderBy: { price: "asc" } }), fallbackProducts.filter((product) => product.isSecondHand && product.availability === "Available").slice(0, 4)),
    safeQuery(() => prisma.repairService.findMany({ where: { active: true }, take: 3 }), fallbackRepairServices.slice(0, 3)),
    safeQuery(() => prisma.testimonial.findMany({ take: 3, orderBy: { createdAt: "desc" } }), fallbackTestimonials.slice(0, 3))
  ]);
  const settings = settingsResult.data || fallbackSettings;
  const featured = featuredResult.data.length ? featuredResult.data : fallbackProducts.filter((product) => product.isFeatured).slice(0, 4);
  const secondHand = secondHandResult.data.length ? secondHandResult.data : fallbackProducts.filter((product) => product.isSecondHand).slice(0, 4);
  const services = servicesResult.data.length ? servicesResult.data : fallbackRepairServices.slice(0, 3);
  const testimonials = testimonialsResult.data.length ? testimonialsResult.data : fallbackTestimonials.slice(0, 3);
  const whatsapp = settings.whatsappNumber;

  const whyChoose: { Icon: LucideIcon; title: string; copy: string }[] = [
    { Icon: ShieldCheck, title: "Transparent checks", copy: "Second-hand phones include condition, battery health, and inspection notes." },
    { Icon: Wrench, title: "Repair focus", copy: "Issues are diagnosed before repair work starts and pricing is explained clearly." },
    { Icon: Award, title: "Warranty options", copy: "Warranty information is shown product by product so customers know what is covered." },
    { Icon: Timer, title: "Fast responses", copy: "WhatsApp buttons make product and repair conversations quick." },
    { Icon: Sparkles, title: "Clean selection", copy: "Products are organized by model, condition, storage, price, and availability." }
  ];

  return (
    <main>
      <section className="relative min-h-[calc(100vh-4rem)] overflow-hidden px-4 py-16 sm:px-6 lg:px-8">
        <div className="absolute inset-0">
          <Image alt="Premium iPhone display at FS93" className="object-cover opacity-40" fill priority sizes="100vw" src="https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=1800&q=85" />
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian/60 via-obsidian/88 to-obsidian" />
        </div>
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 pt-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <Badge tone="gold">Local iPhone shop · Sales · Repairs · Accessories</Badge>
            <h1 className="mt-6 max-w-4xl text-5xl font-semibold tracking-normal text-white sm:text-6xl lg:text-7xl">
              {settings?.heroTitle || "Premium iPhones, Trusted Repairs & Smart Deals"}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-steel">
              {settings?.heroSubtitle || "FS93 sells new iPhones, second-hand iPhones, accessories, and repairs iPhones with quality checking and friendly local support."}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link className="rounded-full bg-frost px-6 py-3 text-center text-sm font-semibold text-obsidian" href="/products">Shop iPhones</Link>
              <Link className="rounded-full border border-white/15 px-6 py-3 text-center text-sm font-semibold text-frost hover:bg-white/10" href="/repairs">Book a Repair</Link>
              <Link className="rounded-full border border-white/15 px-6 py-3 text-center text-sm font-semibold text-frost hover:bg-white/10" href="/contact">Contact FS93</Link>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {["Quality Checked", "Genuine Parts", "Fast Repairs", "Warranty Available", "Best Local Prices"].map((badge, index) => (
              <Card className={index === 4 ? "sm:col-span-2" : ""} key={badge}>
                <CheckCircle className="mb-4 text-accent" />
                <h3 className="font-semibold">{badge}</h3>
                <p className="mt-2 text-sm leading-6 text-steel">Clear advice, careful checks, and practical support before and after purchase.</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Section eyebrow="Featured" title="Featured products">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => <ProductCard product={product} whatsappNumber={whatsapp} key={product.id} />)}
        </div>
      </Section>

      <Section eyebrow="Smart deals" title="Second-hand iPhone deals" className="bg-black/30">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {secondHand.map((product) => <ProductCard product={product} whatsappNumber={whatsapp} key={product.id} />)}
        </div>
      </Section>

      <Section eyebrow="Repairs" title="Trusted iPhone repair services" subtitle="Book screen replacement, battery replacement, charging repairs, camera repairs, water damage checks, software fixes, and full iPhone diagnosis.">
        <div className="grid gap-5 md:grid-cols-3">
          {services.map((service) => <RepairServiceCard service={service} key={service.id} />)}
        </div>
      </Section>

      <Section eyebrow="Why FS93" title="A premium local shop experience" className="bg-black/30">
        <div className="grid gap-5 md:grid-cols-4">
          {whyChoose.map(({ Icon, title, copy }) => (
            <Card className="md:first:col-span-2" key={title}>
              <Icon className="text-accent" />
              <h3 className="mt-4 font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-steel">{copy}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section eyebrow="Customers" title="What customers say">
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((testimonial) => <TestimonialCard testimonial={testimonial} key={testimonial.id} />)}
        </div>
      </Section>

      <Section eyebrow="FAQ" title="Quick answers" className="bg-black/30">
        <FAQAccordion limit={4} />
      </Section>

      <Section>
        <div className="glass rounded-lg p-8 text-center">
          <h2 className="text-3xl font-semibold">Need a price, reservation, or repair slot?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-steel">Message FS93 on WhatsApp for current stock, second-hand inspection details, repair estimates, and opening hours.</p>
          <a className="mt-6 inline-flex rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white" href={whatsappUrl(whatsapp, "Hello FS93, I need help with an iPhone.")}>Contact FS93 on WhatsApp</a>
        </div>
      </Section>
    </main>
  );
}
