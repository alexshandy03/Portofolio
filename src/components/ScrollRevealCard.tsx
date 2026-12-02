"use client";

import React, { useEffect, useRef, useState } from "react";

interface ScrollRevealCardProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  initialVisible?: boolean;
}

/**
 * Wraps content cards with bidirectional scroll reveal (animates on both
 * scroll down and scroll up) and an interactive emerald hover highlight.
 */
export function ScrollRevealCard({
  children,
  className = "",
  delayMs = 0,
  initialVisible = false,
}: ScrollRevealCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(initialVisible);
  const [scrollDir, setScrollDir] = useState<"down" | "up">("down");
  const [spot, setSpot] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const currentY = window.scrollY;
      if (currentY > lastY) {
        setScrollDir("down");
      } else if (currentY < lastY) {
        setScrollDir("up");
      }
      lastY = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setIsVisible(true);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible(entry.isIntersecting);
        });
      },
      {
        threshold: 0.05,
        rootMargin: "40px 0px 40px 0px",
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x, y, active: true });
  };

  const hiddenTransform =
    scrollDir === "down"
      ? "translate-y-7 scale-[0.98]"
      : "-translate-y-7 scale-[0.98]";

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpot((prev) => ({ ...prev, active: false }))}
      style={{
        transitionDelay: isVisible ? `${delayMs}ms` : "0ms",
      }}
      className={`group relative overflow-hidden transition-all duration-500 ease-out will-change-transform motion-reduce:transform-none motion-reduce:opacity-100 [@media(hover:hover)]:hover:-translate-y-1.5 [@media(hover:hover)]:hover:border-emerald-500/60 [@media(hover:hover)]:hover:ring-2 [@media(hover:hover)]:hover:ring-emerald-500/25 [@media(hover:hover)]:hover:shadow-xl [@media(hover:hover)]:hover:shadow-emerald-950/10 ${isVisible
          ? "opacity-100 translate-y-0 scale-100"
          : `opacity-0 ${hiddenTransform}`
        } ${className}`}
    >
      {/* Interactive cursor-following emerald hover highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300 max-md:hidden"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${spot.x}% ${spot.y}%, rgba(16, 185, 129, 0.14), transparent 65%)`,
        }}
      />
      {/* Top subtle highlight bar on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-600 opacity-0 transition-opacity duration-300 [@media(hover:hover)]:group-hover:opacity-100"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
