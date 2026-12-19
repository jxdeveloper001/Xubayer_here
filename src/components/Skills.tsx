import Reveal from "./Reveal";
import { skills } from "@/data/site";

/** Skills — the five groups Xubayer supplied, in the same card and pill
 *  language as the rest of the page. */
export default function Skills() {
  return (
    <section id="skills" className="border-t border-line px-6 py-14 sm:px-10">
      <Reveal>
        <h2 className="text-[1.4rem] font-bold tracking-tight text-ink">Skills</h2>
      </Reveal>
      <div className="mt-6 grid gap-[10px] sm:grid-cols-2">
        {skills.map((group, i) => (
          <Reveal
            key={group.group}
            delay={i * 70}
            className={i === skills.length - 1 ? "sm:col-span-2" : ""}
          >
            <article className="h-full rounded-[20px] bg-card p-5 shadow-[inset_0_3px_0_0_#fff]">
              <h3 className="text-[0.95rem] font-bold tracking-tight text-ink">
                {group.group}
              </h3>
              <ul className="mt-3.5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-line bg-white px-3 py-1.5 text-[0.83rem] font-semibold text-ink"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
