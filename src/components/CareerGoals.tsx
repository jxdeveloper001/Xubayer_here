import Reveal from "./Reveal";
import { careerGoals } from "@/data/site";

/** "Career Goals" — the original continuous-scrolling card row, kept
 *  exactly, with honest content: the five roles Xubayer is aiming for.
 *  No testimonials were supplied, so none are invented. The track holds
 *  two copies of the set and pauses on hover. */
export default function CareerGoals() {
  const doubled = [...careerGoals, ...careerGoals];

  return (
    <section id="goals" aria-label="Career goals" className="border-t border-line py-14">
      <Reveal className="px-6 sm:px-10">
        <h2 className="text-center text-[1.4rem] font-bold tracking-tight text-ink">
          Career Goals
        </h2>
        <p className="mx-auto mt-2 max-w-sm text-center text-[0.92rem] leading-relaxed text-muted">
          The roles I&apos;m building towards, project by project.
        </p>
      </Reveal>

      <div className="testimonials-fade group relative left-1/2 mt-9 w-screen -translate-x-1/2 overflow-hidden py-1">
        <div className="testimonials-track flex w-max gap-4 px-2 group-hover:[animation-play-state:paused]">
          {doubled.map((goal, i) => (
            <article
              key={`${goal.role}-${i}`}
              aria-hidden={i >= careerGoals.length || undefined}
              className="flex w-[290px] shrink-0 flex-col rounded-[20px] bg-card p-4 shadow-[inset_0_3px_0_0_#fff] sm:w-[320px]"
            >
              <p className="text-[0.88rem] leading-relaxed text-ink/85">{goal.detail}</p>
              <div className="mt-auto flex items-center gap-3 pt-4">
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-[0.85rem] font-bold text-white"
                  aria-hidden="true"
                >
                  {goal.role.charAt(0)}
                </span>
                <span>
                  <span className="block text-[0.88rem] font-bold leading-tight text-ink">
                    {goal.role}
                  </span>
                  <span className="block text-[0.8rem] leading-tight text-muted">{goal.label}</span>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
