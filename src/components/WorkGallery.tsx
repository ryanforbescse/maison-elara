"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const galleryItems = [
  {
    image: "/images/gallery-blonde-hair.jpg",
    title: "Blonde Hair",
    category: "COLOUR & STYLING",
  },
  {
    image: "/images/gallery-curly-hair.jpg",
    title: "Natural Texture",
    category: "HAIR ARTISTRY",
  },
  {
    image: "/images/gallery-nails.jpg",
    title: "Nail Details",
    category: "NAIL STUDIO",
  },
  {
    image: "/images/kevin-hellhake-0eye7dWdkkE-unsplash.jpg",
    title: "Beauty Portrait",
    category: "BEAUTY ATELIER",
  },
  {
    image: "/images/pexels-oleksandra-23349912.jpg",
    title: "Beauty Ritual",
    category: "THE ART OF BEAUTY",
  },
  {
    image: "/images/pexels-michael-obstoj-1772571864-32388557.jpg",
    title: "Makeup Artistry",
    category: "MAKEUP",
  },
];

export default function WorkGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);

      if (event.key === "ArrowRight") {
        setActiveIndex((current) =>
          current === null ? null : (current + 1) % galleryItems.length,
        );
      }

      if (event.key === "ArrowLeft") {
        setActiveIndex((current) =>
          current === null
            ? null
            : (current - 1 + galleryItems.length) % galleryItems.length,
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex]);

  return (
    <section
      id="our-work"
      className="bg-[#f3eee6] px-6 py-24 md:px-16 md:py-32"
    >
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-14 flex flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-end">
          <div>
            <p className="mb-5 text-[10px] tracking-[0.35em] text-[#a18a6a]">
              A CURATED COLLECTION
            </p>
            <h2 className="serif text-5xl text-[#29221e] md:text-7xl">
              The art of our work.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-[#766c62]">
            A glimpse into the details, creativity and beauty that inspire every
            experience at Maison Élara.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-[2px] md:grid-cols-3">
          {galleryItems.map((item, index) => (
            <button
              key={item.image}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="group relative text-left"
              aria-label={`View ${item.title}`}
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-[#e5dbcf]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-90" />

                <div className="absolute bottom-0 left-0 w-full p-4 text-left md:p-7">
                  <p className="text-[8px] tracking-[0.25em] text-[#d1b47d] md:text-[9px]">
                    {item.category}
                  </p>
                  <h3 className="serif mt-2 text-lg text-white md:text-2xl">
                    {item.title}
                  </h3>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#171411]/95 p-5 md:p-12"
          onClick={() => setActiveIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image viewer"
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            className="absolute right-6 top-6 z-10 text-3xl text-white"
            aria-label="Close gallery"
          >
            ×
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setActiveIndex(
                (activeIndex - 1 + galleryItems.length) % galleryItems.length,
              );
            }}
            className="absolute left-3 z-10 px-3 py-5 text-3xl text-white md:left-8"
            aria-label="Previous image"
          >
            ‹
          </button>

          <div
            className="relative h-[70vh] w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={galleryItems[activeIndex].image}
              alt={galleryItems[activeIndex].title}
              fill
              sizes="90vw"
              className="object-contain"
            />
            <div className="absolute -bottom-10 left-0 w-full text-center text-[10px] tracking-[0.25em] text-white">
              {galleryItems[activeIndex].title.toUpperCase()} ·{" "}
              {String(activeIndex + 1).padStart(2, "0")} / 06
            </div>
          </div>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setActiveIndex((activeIndex + 1) % galleryItems.length);
            }}
            className="absolute right-3 z-10 px-3 py-5 text-3xl text-white md:right-8"
            aria-label="Next image"
          >
            ›
          </button>
        </div>
      )}
    </section>
  );
}
