import Image from "next/image";
import { Code2 } from "lucide-react";
import Reveal from "./Reveal";
import { about, site } from "@/data/site";

export default function About() {
  return (
    <section id="about" className="border-t border-line px-6 py-14 sm:px-10">
      <Reveal>
        <div className="max-w-[720px]">
          <h2 className="text-[1.4rem] font-bold tracking-tight text-ink">About</h2>
          {about.map((paragraph, i) => (
            <p
              key={paragraph}
              className={`${i === 0 ? "mt-4" : "mt-3"} text-[0.98rem] leading-relaxed text-muted`}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </Reveal>

      <Reveal delay={120}>
        <div className="relative mx-auto mt-10 h-[300px] max-w-[430px]">
          <figure className="absolute left-0 top-10 w-[190px] -rotate-6 border border-line bg-white p-2 pb-3 shadow-[0_18px_36px_-16px_rgba(0,0,0,0.35)]">
            <span className="relative block aspect-square overflow-hidden bg-card">
              <Image src={site.portrait} alt={site.portraitAlt} fill sizes="190px" className="object-cover object-[50%_30%]" />
            </span>
            <figcaption className="pt-2 text-center font-hand text-[0.95rem] text-ink">
              Xubayer Ahmed
            </figcaption>
          </figure>
          <figure className="absolute right-0 top-0 w-[190px] rotate-3 border border-line bg-white p-2 pb-3 shadow-[0_18px_36px_-16px_rgba(0,0,0,0.35)]">
            {/* No second photograph was supplied, so this polaroid holds a
                clean code monogram instead of a fake photo. */}
            <span className="relative flex aspect-square flex-col items-center justify-center gap-3 overflow-hidden bg-ink text-white">
              <span className="flex h-14 w-14 items-center justify-center rounded-[16px] bg-white/10">
                <Code2 className="h-8 w-8" strokeWidth={2.2} />
              </span>
              <span className="px-4 text-center text-[0.82rem] font-semibold leading-snug tracking-tight">
                React · Next.js
                <br />
                TypeScript · Node.js
              </span>
            </span>
            <figcaption className="pt-2 text-center font-hand text-[0.95rem] text-ink">
              Full-Stack Developer
            </figcaption>
          </figure>
        </div>
      </Reveal>
    </section>
  );
}
