"use client";

import { useState } from "react";
import {
  Code2,
  Database,
  Globe,
  Layers,
  LayoutTemplate,
  Server,
  ShoppingCart,
  Smartphone,
} from "lucide-react";
import Reveal from "./Reveal";
import { services } from "@/data/site";

/** "How Can I Help?" — the template's real design, measured in the browser:
 *  a compact 2-column grid (510px, 250px cards, 10px gap) of #fafafa cards,
 *  each with two small 62px thumbnails floating tilted (-6° / +8°) and
 *  overlapping at the top, and the label left-aligned at the bottom.
 *  Heading 32px / weight 400, subtitle 16px #5a5a5a, both centred.
 *  Cards rise in with a stagger on scroll. Hovering a card (or tapping it
 *  on touch, where there is no hover) spreads its two thumbnails slightly
 *  apart; they glide back together when the hover/tap ends.
 *  Xubayer's eight services, so the same compact 2-column grid runs to
 *  four rows. No screenshots were supplied, so the two tilted tiles are
 *  code-drawn: an icon tile and a stack tile. */

const serviceIcons = {
  globe: Globe,
  layers: Layers,
  code: Code2,
  server: Server,
  database: Database,
  layout: LayoutTemplate,
  cart: ShoppingCart,
  smartphone: Smartphone,
} as const;
export default function Services() {
  // Tapped card on touch devices (no hover there): same spread as hover.
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="services" className="border-t border-line px-6 py-14 sm:px-10">
      <Reveal>
        <h2 className="text-center text-[2rem] font-normal leading-tight tracking-tight text-ink">
          How Can I Help?
        </h2>
        <p className="mx-auto mt-2 max-w-sm text-center text-base leading-relaxed text-[#5a5a5a]">
          Let&apos;s turn your vision into something amazing.
        </p>
      </Reveal>
      <div className="mx-auto mt-9 grid max-w-[510px] grid-cols-2 gap-[10px]">
        {services.map((service, i) => {
          const Icon = serviceIcons[service.icon];
          return (
          <Reveal key={service.title} delay={i * 80}>
            <article
              className="group relative h-[188px] cursor-pointer bg-card shadow-[inset_0_3px_0_0_#fff]"
              style={{ borderRadius: service.radius }}
              onClick={() => setActive(active === i ? null : i)}
            >
              <span
                className={`absolute left-5 top-[18px] block h-[62px] w-[62px] rotate-[-6deg] overflow-hidden rounded-[12px] bg-white shadow-[-3px_5px_13px_0px_rgba(0,0,0,0.1),-13px_20px_24px_0px_rgba(0,0,0,0.09)] transition-transform duration-500 ease-out group-hover:-translate-x-1.5 group-hover:-translate-y-1 ${
                  active === i ? "-translate-x-1.5 -translate-y-1" : ""
                }`}
              >
                <span className="flex h-full w-full items-center justify-center bg-ink text-white">
                  <Icon className="h-7 w-7" strokeWidth={1.9} />
                </span>
              </span>
              <span
                className={`absolute left-[51px] top-[30px] block h-[62px] w-[62px] rotate-[8deg] overflow-hidden rounded-[12px] bg-white shadow-[-3px_5px_13px_0px_rgba(0,0,0,0.1),-13px_20px_24px_0px_rgba(0,0,0,0.09)] transition-transform duration-500 ease-out group-hover:translate-x-1.5 group-hover:translate-y-1 ${
                  active === i ? "translate-x-1.5 translate-y-1" : ""
                }`}
              >
                <span className="flex h-full w-full items-center justify-center bg-pill-green-bg text-[0.95rem] font-bold tracking-tight text-pill-green-text">
                  {service.tile}
                </span>
              </span>
              <h3 className="absolute bottom-[16px] left-5 right-4 text-[0.95rem] font-normal leading-snug text-black">
                {service.title}
              </h3>
            </article>
          </Reveal>
          );
        })}
      </div>
    </section>
  );
}
