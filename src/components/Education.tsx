import Reveal from "./Reveal";
import { education } from "@/data/site";

const pillStyles = {
  dark: "bg-ink text-white",
  neutral: "bg-card text-ink",
  green: "bg-pill-green-bg text-pill-green-text",
} as const;

/** Education — the original experience-row design, with Xubayer's own
 *  education: Class 10 completed, self-taught, continuously learning. */
export default function Education() {
  return (
    <section id="education" className="border-t border-line px-6 py-14 sm:px-10">
      <Reveal>
        <h2 className="text-[1.4rem] font-bold tracking-tight text-ink">Education</h2>
      </Reveal>
      <Reveal delay={100}>
        <ul className="mt-6 max-w-[760px]">
          {education.map((row) => (
            <li
              key={`${row.period}-${row.title}`}
              className="-mx-3 flex items-baseline gap-4 rounded-xl border-b border-line px-3 py-5 transition-colors last:border-b-0 hover:bg-[#f6f6f6]"
            >
              <span className="w-[104px] shrink-0 pt-0.5 text-[0.83rem] leading-snug text-muted">
                {row.period}
              </span>
              <p className="text-[0.95rem] leading-relaxed text-ink">
                <span className="font-semibold">{row.title}</span>{" "}
                <span className="text-muted">—</span>{" "}
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[0.82rem] font-semibold ${pillStyles[row.labelStyle]}`}
                >
                  {row.label}
                </span>
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-5 max-w-[720px] text-[0.95rem] leading-relaxed text-muted">
          Continuously learning through practical projects and independent study.
        </p>
      </Reveal>
    </section>
  );
}
