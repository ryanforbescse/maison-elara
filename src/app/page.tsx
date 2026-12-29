"use client";

import Image from "next/image";
import WorkGallery from "@/components/WorkGallery";
import dynamic from "next/dynamic";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  Menu,
  X,
  Sparkles,
  ChevronRight,
} from "lucide-react";

const Hero3D = dynamic(() => import("@/components/Hero3D"), {
  ssr: false,
  loading: () => null,
});
const services = [
  {
    name: "Hair Artistry",
    number: "01",
    description:
      "Precision cuts, signature styling and effortless finishes designed around you.",
    detail: "CUT · BLOW DRY · STYLING",
    image: "/images/pexels-mths-6487878.jpg",
  },
  {
    name: "Colour Atelier",
    number: "02",
    description: "Dimensional colour, luminous balayage and bespoke shades.",
    detail: "BALAYAGE · GLOSS · COLOUR",
    image: "/images/pexels-orhunruzgaroz-7384654.jpg",
  },
  {
    name: "Hair Rituals",
    number: "03",
    description:
      "Restorative treatments and luxurious rituals for healthier-looking hair.",
    detail: "REPAIR · HYDRATION · CARE",
    image: "/images/pexels-cottonbro-3993454.jpg",
  },
  {
    name: "Nail Studio",
    number: "04",
    description:
      "Refined manicures and polished details with timeless elegance.",
    detail: "MANICURE · PEDICURE · NAIL ART",
    image: "/images/pexels-arteliusnis-3541811-5525056.jpg",
  },
  {
    name: "Skin Atelier",
    number: "05",
    description:
      "Thoughtful skincare experiences focused on glow and rejuvenation.",
    detail: "FACIALS · GLOW · SKINCARE",
    image: "/images/pexels-yankrukov-7020247.jpg",
  },
  {
    name: "Makeup",
    number: "06",
    description:
      "Beautifully considered looks for occasions, evenings and everything between.",
    detail: "EVENT · EVENING · BRIDAL",
    image: "/images/pexels-michael-obstoj-1772571864-32388557.jpg",
  },
];

const artists = [
  {
    name: "Sofia Laurent",
    role: "Creative Director",
    specialty: "Signature Hair & Styling",
    image: "/images/hero-hair.jpg",
  },
  {
    name: "Amara Ellis",
    role: "Senior Colourist",
    specialty: "Balayage & Colour",
    image: "/images/salon-experience.jpg",
  },
  {
    name: "Elena Moreau",
    role: "Beauty Specialist",
    specialty: "Skin & Beauty Rituals",
    image: "/images/salon-interior.jpg",
  },
];

export default function Home() {
  const [activeService, setActiveService] = useState(0);
  const servicePanelRef = useRef<HTMLDivElement>(null);
  const [slider, setSlider] = useState(50);
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingService, setBookingService] = useState("Hair Artistry");
  const [minimumDate, setMinimumDate] = useState("");

  useEffect(() => {
    const today = new Date();
    const localDate = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, "0"),
      String(today.getDate()).padStart(2, "0"),
    ].join("-");

    setMinimumDate(localDate);
  }, []);

  useEffect(() => {
    if (!servicePanelRef.current) return;

    gsap.fromTo(
      servicePanelRef.current,
      { autoAlpha: 0, y: 16 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.65,
        ease: "power2.out",
      },
    );
  }, [activeService]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const heroTimeline = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      heroTimeline
        .fromTo(
          ".hero-image",
          { scale: 1.12, autoAlpha: 0.7 },
          { scale: 1, autoAlpha: 1, duration: 2.2, ease: "power2.out" },
          0,
        )
        .fromTo(
          ".hero-eyebrow",
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: 0.8 },
          0.35,
        )
        .fromTo(
          ".hero-title",
          { autoAlpha: 0, y: 45 },
          { autoAlpha: 1, y: 0, duration: 1.1 },
          0.55,
        )
        .fromTo(
          ".hero-copy",
          { autoAlpha: 0, y: 25 },
          { autoAlpha: 1, y: 0, duration: 0.8 },
          1,
        )
        .fromTo(
          ".hero-actions",
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: 0.8 },
          1.2,
        );

      gsap.to(".hero-image", {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.utils.toArray<HTMLElement>(".reveal-up").forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 35 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: "power2.out",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>(".reveal-image").forEach((element) => {
        gsap.fromTo(
          element,
          { clipPath: "inset(0 0 12% 0)", scale: 1.04 },
          {
            clipPath: "inset(0 0 0% 0)",
            scale: 1,
            duration: 1.2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: element,
              start: "top 85%",
              once: true,
            },
          },
        );
      });
    });

    return () => context.revert();
  }, []);

  function sendBooking(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = new FormData(e.currentTarget);
    const name = form.get("name");
    const phone = form.get("phone");
    const date = form.get("date");
    const time = form.get("time");
    const service = form.get("service");
    const message = `Hello MAISON ÉLARA, I would like to request an appointment.

Name: ${name}
Phone: ${phone}
Service: ${service}
Preferred date: ${date}
Preferred time: ${time}

Please let me know your availability.`;

    window.open(
      `https://wa.me/971500000000?text=${encodeURIComponent(message)}`,
      "_blank",
    );
  }

  return (
    <main className="overflow-hidden">
      {/* NAVIGATION */}
      <header className="absolute top-0 left-0 z-50 w-full text-white">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-6 md:px-12 md:py-8">
          <a href="#" className="serif text-2xl tracking-[0.13em] md:text-3xl">
            MAISON ÉLARA
            <span className="mt-1 block text-center font-sans text-[8px] tracking-[0.45em]">
              BEAUTY ATELIER
            </span>
          </a>

          <nav className="hidden items-center gap-9 lg:flex">
            {[
              ["THE ATELIER", "#atelier"],
              ["SERVICES", "#services"],
              ["TRANSFORMATION", "#transformation"],
              ["OUR WORK", "#our-work"],
              ["OUR ARTISTS", "#artists"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="text-[9px] tracking-[0.2em] transition-opacity hover:opacity-60"
              >
                {label}
              </a>
            ))}
          </nav>

          <a
            href="#booking"
            className="hidden border border-white/60 px-6 py-3 text-[9px] tracking-[0.2em] transition-colors hover:bg-white hover:text-[#29221e] md:block"
          >
            BOOK YOUR EXPERIENCE
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {menuOpen && (
          <div
            id="mobile-navigation"
            className="absolute left-0 top-full w-full bg-[#29221e] px-8 py-8 lg:hidden"
          >
            {[
              ["The Atelier", "#atelier"],
              ["Services", "#services"],
              ["Transformation", "#transformation"],
              ["Our Work", "#our-work"],
              ["Our Artists", "#artists"],
              ["Book Appointment", "#booking"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="block border-b border-white/10 py-4 text-xs tracking-[0.2em]"
              >
                {label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* HERO */}
      <section className="hero-section relative flex min-h-[720px] h-[100svh] items-center bg-[#29221e] text-white">
        <Image
          src="/images/hero-hair.jpg"
          alt="Luxury beauty editorial portrait"
          fill
          priority
          sizes="100vw"
          className="hero-image object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/25" />

        <div className="pointer-events-none absolute right-0 top-0 z-[5] hidden h-full w-[42%] xl:block">
          <Hero3D />
        </div>
        <div className="hero-content relative z-10 mx-auto w-full max-w-[1600px] px-7 pt-24 md:px-16">
          <div className="max-w-3xl">
            <p className="hero-eyebrow eyebrow mb-7 text-[#e4cba6]">
              A NEW EXPRESSION OF BEAUTY · DUBAI
            </p>

            <h1 className="hero-title serif text-[clamp(4.5rem,10vw,9rem)] leading-[0.86] tracking-[-0.045em]">
              The Art of
              <br />
              <span className="pl-8 italic text-[#e8d7bf] md:pl-24">
                Transformation.
              </span>
            </h1>

            <p className="hero-copy mt-10 max-w-md text-sm leading-7 text-white/75 md:ml-24">
              Beauty is personal. Your experience should be too. Discover a
              world where artistry meets individuality.
            </p>

            <div className="hero-actions mt-9 flex flex-wrap items-center gap-7 md:ml-24">
              <a
                href="#booking"
                className="group flex items-center gap-5 bg-[#e8d7bf] px-7 py-4 text-[10px] tracking-[0.18em] text-[#29221e] transition-colors hover:bg-white"
              >
                DISCOVER YOUR EXPERIENCE
                <ArrowRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>

              <a
                href="#services"
                className="text-[10px] tracking-[0.18em] text-white/80 hover:text-white"
              >
                EXPLORE SERVICES
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 right-8 hidden items-center gap-4 md:flex">
          <span className="eyebrow text-white/60">SCROLL TO DISCOVER</span>
          <ArrowDown size={15} className="float-slow" />
        </div>

        <div className="absolute bottom-10 left-8 hidden text-[9px] tracking-[0.2em] text-white/60 md:block">
          BEAUTY · ARTISTRY · INDIVIDUALITY
        </div>
      </section>

      {/* INTRODUCTION */}
      <section
        id="atelier"
        className="bg-[#f3eee6] px-6 py-28 md:px-16 md:py-40"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2">
          <div>
            <p className="eyebrow mb-7 text-[#a68c6c]">THE MAISON PHILOSOPHY</p>

            <h2 className="serif text-5xl leading-[1.05] tracking-tight md:text-7xl">
              Beauty is not
              <br />
              a definition.
              <br />
              <span className="italic text-[#a68c6c]">It is expression.</span>
            </h2>

            <p className="mt-8 max-w-md text-sm leading-8 text-[#756b62]">
              At MAISON ÉLARA, we believe the most beautiful transformations
              begin with understanding what makes you, uniquely you. Every
              detail is considered. Every experience is personal.
            </p>

            <a
              href="#services"
              className="mt-9 inline-flex items-center gap-4 border-b border-[#a68c6c] pb-3 text-[10px] tracking-[0.2em]"
            >
              DISCOVER OUR WORLD <ArrowRight size={14} />
            </a>
          </div>

          <div className="relative">
            <div className="relative h-[420px] overflow-hidden md:h-[600px]">
              <Image
                src="/images/salon-interior.jpg"
                alt="Elegant salon interior"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-1000 hover:scale-105"
              />
            </div>

            <div className="absolute -bottom-8 -left-5 bg-[#e7d9c7] px-8 py-7 md:-left-12">
              <p className="serif text-3xl italic">A moment for you.</p>
              <p className="eyebrow mt-2 text-[#88735c]">
                THE ÉLARA EXPERIENCE
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section
        id="services"
        className="bg-[#29221e] px-6 py-28 text-[#f3eee6] md:px-16 md:py-36"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 flex flex-wrap items-end justify-between gap-8">
            <div>
              <p className="eyebrow mb-6 text-[#c4a77d]">
                THE ART OF SELF EXPRESSION
              </p>
              <h2 className="serif text-6xl md:text-8xl">Our services.</h2>
            </div>
            <p className="max-w-xs text-sm leading-7 text-white/55">
              Thoughtfully curated beauty experiences, created around your
              individuality.
            </p>
          </div>

          <div className="grid gap-14 md:grid-cols-[1fr_1fr] md:gap-20">
            <div>
              {services.map((service, index) => (
                <button
                  key={service.number}
                  onClick={() => setActiveService(index)}
                  className={`group flex w-full items-center justify-between border-b border-white/15 py-6 text-left transition-all ${
                    activeService === index
                      ? "text-[#e8d7bf]"
                      : "text-white/55 hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-7">
                    <span className="text-[10px] tracking-widest">
                      {service.number}
                    </span>
                    <span className="serif text-2xl md:text-3xl">
                      {service.name}
                    </span>
                  </span>
                  <ChevronRight
                    size={19}
                    className={`transition-transform ${activeService === index ? "translate-x-1" : ""}`}
                  />
                </button>
              ))}
            </div>

            <div
              ref={servicePanelRef}
              className="overflow-hidden border border-white/10 bg-[#332a25]"
            >
              <div className="relative h-[420px] overflow-hidden md:h-[600px]">
                <Image
                  key={services[activeService].image}
                  src={services[activeService].image}
                  alt={services[activeService].name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-1000 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#211a17]/65 via-transparent to-transparent" />
                <span className="absolute bottom-6 left-6 text-[10px] tracking-[0.25em] text-white/80">
                  MAISON ÉLARA · {services[activeService].number}
                </span>
              </div>

              <div className="p-6 md:p-7">
                <span className="eyebrow text-[#c4a77d]">
                  {services[activeService].detail}
                </span>

                <h3 className="serif mt-3 text-3xl md:text-4xl">
                  {services[activeService].name}
                </h3>

                <p className="mt-3 max-w-sm text-sm leading-6 text-white/60">
                  {services[activeService].description}
                </p>

                <a
                  href="#booking"
                  onClick={() =>
                    setBookingService(services[activeService].name)
                  }
                  className="mt-5 inline-flex items-center gap-4 text-[10px] tracking-[0.2em] text-[#e8d7bf]"
                >
                  EXPLORE THIS EXPERIENCE <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRANSFORMATION */}
      <section
        id="transformation"
        className="bg-[#e9dfd2] px-6 py-28 md:px-16 md:py-36"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p className="eyebrow mb-6 text-[#a68c6c]">THE BEAUTY OF CHANGE</p>
            <h2 className="serif text-5xl md:text-7xl">
              Every detail. <span className="italic">A difference.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-[#756b62]">
              Discover the art of a considered finish. Move the slider to
              explore our visual transformation concept.
            </p>
          </div>

          <div className="relative mx-auto aspect-[4/3] max-w-4xl overflow-hidden bg-[#d4c7b7] md:aspect-[16/9]">
            <Image
              src="/images/hero-hair.jpg"
              alt="Beauty transformation visual"
              fill
              sizes="(max-width: 768px) 100vw, 900px"
              className="object-cover"
            />

            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - slider}% 0 0)` }}
            >
              <div className="absolute inset-0">
                <Image
                  src="/images/hero-hair.jpg"
                  alt="Original beauty portrait"
                  fill
                  sizes="900px"
                  className="object-cover grayscale brightness-75"
                />
              </div>
            </div>

            <div
              className="pointer-events-none absolute bottom-0 top-0 w-px bg-white"
              style={{ left: `${slider}%` }}
            >
              <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-0 rounded-full border border-[#f3eee6] bg-[#c4a77d] text-[#29221e] shadow-xl transition-transform duration-300 hover:scale-110">
                <ChevronRight size={17} className="rotate-180" />
                <ChevronRight size={17} />
              </span>
            </div>

            <span className="absolute bottom-5 left-5 bg-black/45 px-4 py-2 text-[9px] tracking-[0.2em] text-white">
              ORIGINAL
            </span>
            <span className="absolute bottom-5 right-5 bg-black/45 px-4 py-2 text-[9px] tracking-[0.2em] text-white">
              FINISH
            </span>

            <input
              type="range"
              min="0"
              max="100"
              value={slider}
              onChange={(e) => setSlider(Number(e.target.value))}
              aria-label="Compare original and finished image"
              className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
            />
          </div>
          <p className="mt-5 text-center text-[9px] tracking-[0.2em] text-[#81766c]">
            INTERACTIVE IMAGE TREATMENT · DEMONSTRATION
          </p>
        </div>
      </section>
      <WorkGallery />
      {/* SALON EXPERIENCE */}
      <section className="bg-[#f3eee6]">
        <div className="grid md:grid-cols-2">
          <div className="reveal-image relative min-h-[450px] overflow-hidden md:min-h-[650px]">
            <Image
              src="/images/salon-experience.jpg"
              alt="Professional beauty experience"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div className="reveal-up flex flex-col justify-center px-8 py-20 md:px-20">
            <p className="eyebrow mb-7 text-[#a68c6c]">BEYOND THE ORDINARY</p>

            <h2 className="serif text-5xl leading-tight md:text-7xl">
              An experience
              <br />
              <span className="italic text-[#a68c6c]">to remember.</span>
            </h2>

            <p className="mt-8 max-w-md text-sm leading-8 text-[#756b62]">
              Step away from the everyday. Discover a considered space where
              every detail, from the atmosphere to the final touch, is designed
              around your moment.
            </p>

            <a
              href="#booking"
              className="mt-10 inline-flex items-center gap-4 text-[10px] tracking-[0.2em]"
            >
              EXPERIENCE MAISON ÉLARA <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* ARTISTS */}
      <section
        id="artists"
        className="bg-[#e9dfd2] px-6 py-28 md:px-16 md:py-36"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow mb-6 text-[#a68c6c]">
                THE PEOPLE BEHIND THE ART
              </p>
              <h2 className="serif text-6xl md:text-8xl">Meet the artists.</h2>
            </div>
            <p className="max-w-xs text-sm leading-7 text-[#756b62]">
              A fictional demonstration of our atelier's creative team. Real
              artists bring every experience to life.
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {artists.map((artist) => (
              <div key={artist.name} className="reveal-up group">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#d4c7b7]">
                  <Image
                    src={artist.image}
                    alt={`Demo portrait for ${artist.name}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-start justify-between border-b border-[#c9b9a5] py-6">
                  <div>
                    <h3 className="serif text-3xl">{artist.name}</h3>
                    <p className="mt-2 text-[9px] tracking-[0.18em] text-[#88735c]">
                      {artist.role.toUpperCase()}
                    </p>
                    <p className="mt-3 text-xs text-[#756b62]">
                      {artist.specialty}
                    </p>
                  </div>
                  <Sparkles size={17} className="mt-2 text-[#a68c6c]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOOKING */}
      <section
        id="booking"
        className="bg-[#29221e] px-6 py-28 text-[#f3eee6] md:px-16 md:py-36"
      >
        <div className="mx-auto grid max-w-7xl items-start gap-16 md:grid-cols-[0.9fr_1.1fr] md:gap-20 lg:gap-24">
          <div>
            <p className="eyebrow mb-7 text-[#c4a77d]">
              YOUR MOMENT BEGINS HERE
            </p>

            <h2 className="serif max-w-full text-5xl leading-[1.08] sm:text-6xl md:text-7xl lg:text-8xl">
              Your next
              <br />
              <span className="italic text-[#e8d7bf]">transformation</span>
              <br />
              starts here.
            </h2>

            <p className="mt-9 max-w-sm text-sm leading-8 text-white/60">
              Take the first step towards your next beauty experience. Send us
              an appointment request and our team will be in touch.
            </p>

            <div className="mt-12 space-y-5 text-xs text-white/65">
              <p>LOCATION · DUBAI, UNITED ARAB EMIRATES</p>
              <p>INSTAGRAM · @MAISONELARA</p>
              <p>DEMO CONTACT · +971 50 000 0000</p>
            </div>
          </div>

          <div className="min-w-0 border border-white/15 bg-white/[0.03] p-7 md:p-10 lg:p-12">
            <h3 className="serif mb-9 text-4xl">Request an appointment.</h3>

            <form onSubmit={sendBooking} className="space-y-7">
              <div>
                <label
                  htmlFor="name"
                  className="eyebrow mb-3 block text-white/50"
                >
                  YOUR NAME
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  placeholder="Full name"
                  className="w-full border-b border-white/25 bg-transparent py-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#c4a77d]"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="eyebrow mb-3 block text-white/50"
                >
                  PHONE NUMBER
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="+971 ..."
                  className="w-full border-b border-white/25 bg-transparent py-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-[#c4a77d]"
                />
              </div>

              <div>
                <label
                  htmlFor="service"
                  className="eyebrow mb-3 block text-white/50"
                >
                  SELECT YOUR EXPERIENCE
                </label>
                <select
                  id="service"
                  name="service"
                  value={bookingService}
                  onChange={(e) => setBookingService(e.target.value)}
                  className="w-full border-b border-white/25 bg-[#29221e] py-3 text-sm text-white outline-none focus:border-[#c4a77d]"
                >
                  {services.map((service) => (
                    <option key={service.name} value={service.name}>
                      {service.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="date"
                  className="eyebrow mb-3 block text-white/50"
                >
                  PREFERRED DATE
                </label>
                <input
                  id="date"
                  name="date"
                  type="date"
                  min={minimumDate}
                  required
                  className="w-full border-b border-white/25 bg-transparent py-3 text-sm text-white outline-none [color-scheme:dark] focus:border-[#c4a77d]"
                />
              </div>

              <div>
                <label
                  htmlFor="time"
                  className="eyebrow mb-3 block text-white/50"
                >
                  PREFERRED TIME
                </label>
                <select
                  id="time"
                  name="time"
                  required
                  defaultValue=""
                  className="w-full border-b border-white/25 bg-[#29221e] py-3 text-sm text-white outline-none focus:border-[#c4a77d]"
                >
                  <option value="" disabled>
                    Select a preferred time
                  </option>
                  <option value="10:00 AM">10:00 AM</option>
                  <option value="11:00 AM">11:00 AM</option>
                  <option value="12:00 PM">12:00 PM</option>
                  <option value="1:00 PM">1:00 PM</option>
                  <option value="2:00 PM">2:00 PM</option>
                  <option value="3:00 PM">3:00 PM</option>
                  <option value="4:00 PM">4:00 PM</option>
                  <option value="5:00 PM">5:00 PM</option>
                  <option value="6:00 PM">6:00 PM</option>
                </select>
              </div>

              <button
                type="submit"
                className="group flex w-full items-center justify-between bg-[#e8d7bf] px-7 py-5 text-[10px] tracking-[0.2em] text-[#29221e] transition-colors hover:bg-white"
              >
                REQUEST VIA WHATSAPP
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>

              <p className="text-[10px] leading-5 text-white/40">
                This is an appointment request, not a confirmed booking. Our
                team will contact you to confirm availability.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#211b18] px-6 py-12 text-[#f3eee6] md:px-16">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 md:flex-row">
          <div className="text-center md:text-left">
            <p className="serif text-3xl tracking-[0.12em]">MAISON ÉLARA</p>
            <p className="eyebrow mt-2 text-[#c4a77d]">
              THE ART OF TRANSFORMATION
            </p>
          </div>

          <p className="flex items-center gap-3 text-xs tracking-widest text-white/60">
            <span className="text-sm">IG</span> INSTAGRAM · @MAISONELARA
          </p>

          <p className="text-center text-[9px] tracking-widest text-white/40">
            © 2026 MAISON ÉLARA · CONCEPT WEBSITE BY WEBCRAFT
          </p>
        </div>
      </footer>
    </main>
  );
}
