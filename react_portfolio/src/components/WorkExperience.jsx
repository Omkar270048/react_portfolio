import { ChevronDown } from "lucide-react"

const EXPERIENCE_ACCENTS = ["#818cf8", "#fbbf24", "#c084fc", "#34d399"]

export default function WorkExperience({ experiences }) {
  return (
    <section id="experience" className="border-t border-border py-14 sm:py-16">
      <div className="mx-auto max-w-5xl px-6">
        <header className="reveal mb-7 sm:mb-8">
          <p className="mb-2 font-mono text-xs tracking-widest text-accent">
            CAREER TIMELINE
          </p>
          <h2 className="font-display text-3xl font-bold text-text">
            Work Experience
          </h2>
        </header>

        <div className="reveal space-y-3">
          {experiences.map((experience, index) => {
            const accent = EXPERIENCE_ACCENTS[index % EXPERIENCE_ACCENTS.length]

            return (
              <article
                key={experience.id}
                className="overflow-hidden rounded-2xl border bg-card/60 transition-colors duration-300"
                style={{
                  borderColor: `${accent}55`,
                  background: `linear-gradient(135deg, ${accent}14, var(--color-card) 58%)`,
                }}
              >
                <div
                  className="flex items-center gap-3 border-b p-4 sm:gap-4 sm:p-5"
                  style={{ borderColor: `${accent}30` }}
                >
                  <span
                    className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg border font-mono text-xs sm:flex"
                    style={{
                      color: accent,
                      backgroundColor: `${accent}12`,
                      borderColor: `${accent}35`,
                    }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-sm font-semibold leading-snug text-text sm:text-base">
                      {experience.company}
                    </span>
                    <span className="mt-0.5 block text-xs sm:text-sm" style={{ color: accent }}>
                      {experience.role}
                    </span>
                  </span>
                  <span
                    className="shrink-0 rounded-full border px-2.5 py-1 font-mono text-[9px] sm:px-3 sm:text-[10px]"
                    style={{
                      color: accent,
                      backgroundColor: `${accent}0d`,
                      borderColor: `${accent}30`,
                    }}
                  >
                    {experience.period}
                  </span>
                </div>

                <div className="border-t border-border/70 px-4 pb-4 pt-4 sm:px-5 sm:pb-5">
                  <p className="mb-4 max-w-3xl text-xs leading-relaxed text-muted sm:text-sm">
                    {experience.summary}
                  </p>

                  {experience.projects.length > 0 && (
                    <div className="space-y-2">
                      {experience.projects.map((project) => (
                        <details
                          key={project.name}
                          className="group rounded-xl border bg-bg/30 transition-colors"
                          style={{ borderColor: `${accent}28` }}
                        >
                          <summary
                            className="flex cursor-pointer list-none items-center gap-3 px-3 py-3 outline-none transition-colors hover:bg-surface/40 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent sm:px-4"
                          >
                            <span className="min-w-0 flex-1 font-display text-xs font-medium leading-relaxed text-text sm:text-sm">
                              {project.name}
                            </span>
                            <ChevronDown
                              size={15}
                              aria-hidden="true"
                              className="shrink-0 transition-transform group-open:rotate-180"
                              style={{ color: accent }}
                            />
                          </summary>
                          <div
                            className="border-t px-3 pb-3 pt-3 sm:px-4"
                            style={{ borderColor: `${accent}28` }}
                          >
                            <p className="text-xs leading-relaxed text-muted sm:text-sm">
                              {project.description}
                            </p>
                            <div className="mt-3 flex flex-wrap gap-1.5">
                              {project.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-full border px-2.5 py-1 font-mono text-[9px] sm:text-[10px]"
                                  style={{
                                    color: accent,
                                    backgroundColor: `${accent}0d`,
                                    borderColor: `${accent}30`,
                                  }}
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </details>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
