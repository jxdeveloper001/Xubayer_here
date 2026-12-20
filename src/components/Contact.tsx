import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import { FacebookIcon, GithubIcon, WhatsAppIcon } from "./icons";
import { site, socials } from "@/data/site";

/** Contact — GitHub, Facebook and WhatsApp, as supplied by the owner.
 *  No email was supplied, so none is invented. */
export default function Contact() {
  return (
    <section id="contact" className="border-t border-line px-6 py-14 sm:px-10">
      <div className="mx-auto max-w-[680px]">
        <Reveal>
          <h2 className="text-[1.4rem] font-bold tracking-tight text-ink">Get in touch</h2>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">
            Have a project in mind, or just want to say hello? Find my work and
            connect with me on GitHub, Facebook or WhatsApp.
          </p>
        </Reveal>

        <Reveal delay={110}>
          <div className="mt-7 rounded-[20px] bg-card p-6 shadow-[inset_0_3px_0_0_#fff]">
            <div className="flex flex-wrap items-center gap-4">
              <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-white">
                <Image src={site.portrait} alt={site.portraitAlt} fill sizes="64px" className="scale-[1.5] object-cover object-[50%_25%]" />
              </span>
              <div className="min-w-0">
                <p className="text-[1.05rem] font-bold leading-tight tracking-tight text-ink">
                  {site.owner}
                </p>
                <p className="mt-1 text-[0.88rem] leading-tight text-muted">
                  {site.role} · @{socials.githubHandle}
                </p>
              </div>
              <span className="ml-auto inline-flex items-center gap-2 rounded-full bg-pill-green-bg px-3.5 py-2 text-[0.82rem] font-semibold text-pill-green-text">
                <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse-dot" aria-hidden="true" />
                Available
              </span>
            </div>
            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-ink py-3.5 text-[0.95rem] font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              <GithubIcon className="h-[1.05rem] w-[1.05rem]" />
              github.com/{socials.githubHandle}
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-line bg-white py-3.5 text-[0.95rem] font-semibold text-ink transition-transform hover:-translate-y-0.5"
            >
              <FacebookIcon className="h-[1.05rem] w-[1.05rem]" />
              Facebook
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={socials.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-line bg-white py-3.5 text-[0.95rem] font-semibold text-ink transition-transform hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="h-[1.05rem] w-[1.05rem]" />
              WhatsApp · {socials.whatsapp}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
