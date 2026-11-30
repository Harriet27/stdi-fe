"use client";

import { useEffect, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export interface HeroEventItem {
  slug: string;
  title: string;
  excerpt: string;
  dateLabel: string;
  image: string | StaticImageData;
}

interface HeroCarouselProps {
  slides: HeroEventItem[];
  intervalMs?: number;
}

function formatSlideNumber(num: number): string {
  return String(num).padStart(2, "0");
}

export function HeroCarousel({
  slides,
  intervalMs = 3000,
}: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const isProgrammaticScroll = useRef(false);

  const total = slides?.length ?? 0;

  const scrollToSlide = (index: number, behavior: ScrollBehavior = "smooth") => {
    if (total <= 0) return;
    const normalized = ((index % total) + total) % total;
    setActiveIndex(normalized);

    const track = trackRef.current;
    if (track) {
      isProgrammaticScroll.current = true;
      track.scrollTo({
        left: normalized * track.clientWidth,
        behavior,
      });
      window.setTimeout(() => {
        isProgrammaticScroll.current = false;
      }, 450);
    }
  };

  useEffect(() => {
    if (total <= 1 || isPaused) return;

    const timer = window.setInterval(() => {
      const nextIndex = (activeIndex + 1) % total;
      scrollToSlide(nextIndex, "smooth");
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [total, intervalMs, isPaused, activeIndex]);

  const handleTrackScroll = () => {
    if (isProgrammaticScroll.current) return;
    const track = trackRef.current;
    if (!track || track.clientWidth === 0 || total <= 1) return;

    const nearestIndex = Math.round(track.scrollLeft / track.clientWidth);
    const clamped = Math.max(0, Math.min(total - 1, nearestIndex));
    if (clamped !== activeIndex) {
      setActiveIndex(clamped);
    }
  };

  if (!slides || total === 0) return null;

  const current = slides[activeIndex];
  const handlePrev = () => scrollToSlide(activeIndex - 1);
  const handleNext = () => scrollToSlide(activeIndex + 1);

  return (
    <section
      className="hero wrap"
      aria-label="Acara utama"
      aria-roledescription="carousel"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      style={{ position: "relative", overflow: "hidden" }}
    >
      {/* Horizontally Scrollable Slide Track */}
      <div
        ref={trackRef}
        onScroll={handleTrackScroll}
        style={{
          display: "flex",
          flexDirection: "row",
          width: "100%",
          height: "100%",
          overflowX: "auto",
          overflowY: "hidden",
          scrollSnapType: "x mandatory",
          scrollBehavior: "smooth",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        {slides.map((slide, idx) => (
          <div
            key={slide.slug}
            style={{
              position: "relative",
              flex: "0 0 100%",
              width: "100%",
              height: "100%",
              scrollSnapAlign: "start",
              scrollSnapStop: "always",
            }}
          >
            <Image
              src={slide.image}
              alt={slide.title || "Suasana acara di lingkungan STDI"}
              fill
              priority={idx === 0}
              sizes="(max-width: 800px) 100vw, 1200px"
              className="hero-image"
            />
            <div className="hero-shade" />
          </div>
        ))}
      </div>

      <div className="hero-content" style={{ pointerEvents: "none" }}>
        <span className="eyebrow light">
          <i /> ACARA UTAMA · {current.dateLabel.toUpperCase()}
        </span>
        <p className="hero-kicker">
          Momen berbagi, tumbuh, dan berlatih bersama
        </p>
        <h1>
          {current.title === "Perayaan Kathina 2026" ? (
            <>
              Merayakan Kathina,
              <br />
              menumbuhkan kebaikan.
            </>
          ) : (
            current.title
          )}
        </h1>
        <p className="hero-description">{current.excerpt}</p>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            flexWrap: "wrap",
            pointerEvents: "auto",
          }}
        >
          <Link href={`/agenda/${current.slug}`} className="button-light">
            Lihat detail acara <ArrowRight size={16} />
          </Link>

          <div
            role="group"
            aria-label="Navigasi slide acara utama"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
            }}
          >
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Acara sebelumnya"
              style={{
                width: "2.35rem",
                height: "2.35rem",
                borderRadius: "9999px",
                border: "1px solid rgba(255, 255, 255, 0.35)",
                backgroundColor: "rgba(15, 23, 42, 0.45)",
                color: "#ffffff",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <ArrowLeft size={15} />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Acara berikutnya"
              style={{
                width: "2.35rem",
                height: "2.35rem",
                borderRadius: "9999px",
                border: "1px solid rgba(255, 255, 255, 0.35)",
                backgroundColor: "rgba(15, 23, 42, 0.45)",
                color: "#ffffff",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <ArrowRight size={15} />
            </button>
          </div>
        </div>

        {/* Dot Indicators */}
        <div
          role="tablist"
          aria-label="Pilih slide acara utama"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            marginTop: "1.1rem",
            pointerEvents: "auto",
          }}
        >
          {slides.map((slide, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={slide.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`Slide ${idx + 1}: ${slide.title}`}
                onClick={() => scrollToSlide(idx)}
                style={{
                  width: isSelected ? "1.75rem" : "0.6rem",
                  height: "0.6rem",
                  borderRadius: "9999px",
                  border: "none",
                  padding: 0,
                  cursor: "pointer",
                  backgroundColor: isSelected
                    ? "#ffffff"
                    : "rgba(255, 255, 255, 0.42)",
                  transition: "all 200ms ease",
                }}
              />
            );
          })}
        </div>
      </div>

      <div className="hero-index">
        <span>{formatSlideNumber(activeIndex + 1)}</span>
        <span className="index-line" />
        <span>{formatSlideNumber(total)}</span>
      </div>

      <span className="hero-caption">
        MENGHADIRKAN KEDAMAIAN DALAM KEHIDUPAN SEHARI-HARI
      </span>
    </section>
  );
}