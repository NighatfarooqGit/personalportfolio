import { motion } from "framer-motion";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { Sparkle } from "./icons";

// ─── Education data ───────────────────────────────────────────────────────────
const degrees = [
  {
    level: "Bachelor's",
    field: "Software Engineering",
    school: "National University of Modern Languages",
    location: "Islamabad",
    period: "2022 – 2026",
    grade: "3.82",
    gradeLabel: "CGPA",
    highlight: true,
    color: "#a78bfa",
  },
  {
    level: "Intermediate",
    field: "Computer Science (ICS)",
    school: "Sir Syed Science College, Tipu Road",
    location: "Rawalpindi",
    period: "2019 – 2021",
    grade: "972",
    gradeLabel: "/ 1100",
    highlight: false,
    color: "#34d399",
  },
  {
    level: "Matric",
    field: "Computer Science",
    school: "Govt. Johar Memorial Girls High School, Rawalpindi",
    location: "Rawalpindi",
    period: "2017 – 2019",
    grade: "900",
    gradeLabel: "/ 1100",
    highlight: false,
    color: "#60a5fa",
  },
];

const ease = [0.16, 1, 0.3, 1];

export default function Education() {
  return (
    <section id="education" className="bg-ink">
      <SectionHeader index="06" center="Education" right="ACADEMIC RECORD" />

      <div className="section-pad pt-10 pb-24">
        {/* Section title */}
        <Reveal className="flex items-end justify-between gap-6 mb-10">
          <h2 className="font-display uppercase text-2xl md:text-3xl font-medium tracking-tight">
            Academic Background
          </h2>
          <motion.div
            animate={{ rotate: [0, 15, -15, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="text-paper/25 hidden md:block shrink-0"
          >
            <Sparkle className="w-6 h-6" />
          </motion.div>
        </Reveal>

        {/* Cards */}
        <div className="flex flex-col gap-4">
          {degrees.map((deg, i) => (
            <Reveal key={deg.level} delay={i * 0.1} duration={1}>
              <motion.div
                whileHover={{ x: 4 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className={`relative flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8 rounded-xl border p-6 md:p-8 overflow-hidden transition-colors duration-500 cursor-default
                  ${
                    deg.highlight
                      ? "border-paper/15 bg-[#111] hover:bg-paper/[0.03]"
                      : "border-paper/[0.07] bg-paper/[0.015] hover:bg-paper/[0.03]"
                  }`}
              >
                {/* Left accent line */}
                <div
                  className="absolute left-0 inset-y-0 w-[3px] rounded-r-full"
                  style={{
                    background: deg.color,
                    opacity: deg.highlight ? 0.9 : 0.4,
                  }}
                />

                {/* Grade badge */}
                <div className="shrink-0 flex flex-col items-center justify-center w-20 h-20 rounded-xl border border-paper/[0.08] bg-paper/[0.03]">
                  <span
                    className="font-display font-semibold leading-none"
                    style={{
                      color: deg.color,
                      fontSize: deg.grade.length > 3 ? "1.35rem" : "1.75rem",
                    }}
                  >
                    {deg.grade}
                  </span>
                  <span className="text-[10px] text-muted mt-1 uppercase tracking-widest">
                    {deg.gradeLabel}
                  </span>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span
                      className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded-full border"
                      style={{
                        color: deg.color,
                        borderColor: `${deg.color}40`,
                        background: `${deg.color}0f`,
                      }}
                    >
                      {deg.level}
                    </span>
                    {deg.highlight && (
                      <motion.span
                        animate={{ opacity: [1, 0.4, 1] }}
                        transition={{ repeat: Infinity, duration: 2.2 }}
                        className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                      >
                        Completed
                      </motion.span>
                    )}
                  </div>

                  <p className="font-display text-base md:text-lg font-medium text-paper leading-tight">
                    {deg.field}
                  </p>
                  <p className="text-sm text-muted mt-0.5">
                    {deg.school} · {deg.location}
                  </p>
                </div>

                {/* Period */}
                <div className="shrink-0 text-right hidden sm:block">
                  <p className="text-xs text-muted uppercase tracking-widest">
                    {deg.period}
                  </p>
                </div>

                {/* Glow blob for highlight card */}
                {deg.highlight && (
                  <div
                    className="absolute -right-16 -top-16 w-48 h-48 rounded-full blur-[80px] pointer-events-none opacity-10"
                    style={{ background: deg.color }}
                  />
                )}
              </motion.div>
            </Reveal>
          ))}
        </div>

        {/* Animated bottom line */}
        <Reveal delay={0.4}>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.3, ease }}
            className="mt-8 h-px origin-left"
            style={{
              background:
                "linear-gradient(90deg, #a78bfa, #34d399, #60a5fa, transparent)",
            }}
          />
        </Reveal>
      </div>
    </section>
  );
}
