import { useRef, useEffect, useState } from "react";
import { motion, useInView, AnimatePresence, animate } from "framer-motion";
import Reveal from "./Reveal";
import { featuredProjects } from "../data";
import { ArrowRight } from "./icons";

// ─── Company link ─────────────────────────────────────────────────────────────
const COMPANY_URL = "https://thathalits.com";

// ─── Stats ────────────────────────────────────────────────────────────────────
const stats = [
  { label: "Production Bugs Fixed", value: 50, suffix: "+", color: "#a78bfa", barColor: "rgba(167,139,250,0.15)" },
  { label: "New Features Shipped",  value: 20, suffix: "+", color: "#34d399", barColor: "rgba(52,211,153,0.15)"  },
  { label: "AWS Deployments",       value: 10, suffix: "+", color: "#60a5fa", barColor: "rgba(96,165,250,0.15)"  },
  { label: "Manual QA Cycles",      value: 30, suffix: "+", color: "#f472b6", barColor: "rgba(244,114,182,0.15)" },
];

// ─── Animated counter ─────────────────────────────────────────────────────────
function Counter({ to, suffix, color }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return controls.stop;
  }, [inView, to]);

  return (
    <span ref={ref} style={{ color }} className="font-display font-semibold text-3xl md:text-4xl tabular-nums">
      {display}{suffix}
    </span>
  );
}

// ─── Animated bar ─────────────────────────────────────────────────────────────
function AnimatedBar({ value, max, color, barColor, delay }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const pct = Math.round((value / max) * 100);

  return (
    <div ref={ref} className="relative h-1.5 rounded-full overflow-hidden" style={{ background: barColor }}>
      <motion.div
        initial={{ width: 0 }}
        animate={inView ? { width: `${pct}%` } : {}}
        transition={{ duration: 1.4, delay, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-y-0 left-0 rounded-full"
        style={{ background: color, boxShadow: `0 0 8px ${color}` }}
      />
    </div>
  );
}

// ─── Sparkline ────────────────────────────────────────────────────────────────
function SparkLine({ color, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const d = "M0 40 C10 38 18 20 30 18 C42 16 48 30 60 22 C72 14 80 8 90 4";
  return (
    <svg ref={ref} viewBox="0 0 90 44" className="w-full h-8" fill="none">
      <motion.path
        d={d} stroke={color} strokeWidth="1.8" strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={inView ? { pathLength: 1, opacity: 1 } : {}}
        transition={{ duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] }}
        style={{ filter: `drop-shadow(0 0 4px ${color})` }}
      />
    </svg>
  );
}

// ─── Grid lines backdrop ──────────────────────────────────────────────────────
function GridLines() {
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.06]" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="xpGrid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#f8f8f8" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#xpGrid)" />
    </svg>
  );
}

// ─── Video / image modal ──────────────────────────────────────────────────────
function MediaModal({ project, onClose }) {
  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        key="overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 md:p-10"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.92, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl rounded-xl overflow-hidden shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-ink/70 backdrop-blur-md border border-paper/20 flex items-center justify-center text-paper hover:bg-paper/20 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {project.video ? (
            <video
              src={project.video}
              poster={project.image}
              autoPlay
              controls
              controlsList="nodownload"
              loop
              playsInline
              className="w-full max-h-[80vh] object-contain bg-black"
            />
          ) : (
            <img src={project.image} alt={project.title} className="w-full max-h-[80vh] object-contain bg-black" />
          )}

          {/* Caption bar */}
          <div className="bg-[#111] border-t border-paper/10 px-5 py-3 flex items-center justify-between">
            <p className="font-display uppercase text-sm tracking-wide text-paper/80 whitespace-pre-line leading-tight">
              {project.title.replace(/\n/g, " · ")}
            </p>
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-paper/60 hover:text-paper transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                Visit site
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

// ─── Professional Experience ──────────────────────────────────────────────────
function ProfessionalExperience() {
  const maxVal = Math.max(...stats.map((s) => s.value));

  return (
    <>
      {/* Same hairline + eyebrow strip as SectionHeader — no extra section-pad wrapper */}
      <Reveal>
        <div className="section-pad border-t hairline pt-6 pb-6 flex items-center justify-between text-xs">
          <span className="text-muted tracking-widest2">[ 04 ]</span>
          <span className="hidden md:inline text-muted">Experience</span>
          <span className="text-muted">THATHAL ITS</span>
        </div>
      </Reveal>

      <div className="section-pad pb-0">
        <Reveal delay={0.05} duration={1.2}>
          <div className="relative rounded-2xl border border-paper/10 overflow-hidden bg-[#111]">
            <GridLines />

            <div className="absolute -top-32 -left-20 w-72 h-72 rounded-full blur-[100px] opacity-20 pointer-events-none"
                 style={{ background: "radial-gradient(circle, #a78bfa 0%, transparent 70%)" }} />
            <div className="absolute -bottom-20 right-0 w-64 h-64 rounded-full blur-[90px] opacity-15 pointer-events-none"
                 style={{ background: "radial-gradient(circle, #34d399 0%, transparent 70%)" }} />

            <div className="relative z-10 p-7 md:p-10">
              {/* Header row */}
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-10">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="font-display uppercase text-2xl md:text-3xl font-medium tracking-tight text-paper">
                      Associate Software Engineer
                    </span>
                    <motion.span
                      animate={{ opacity: [1, 0.4, 1] }}
                      transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
                      className="flex items-center gap-1.5 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-[10px] uppercase tracking-widest font-mono"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399]" />
                      Current
                    </motion.span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-muted text-sm">at</span>
                    <a
                      href={COMPANY_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link inline-flex items-center gap-1.5 text-paper font-semibold text-sm hover:text-paper/80 transition-colors duration-300"
                    >
                      Thathal ITS
                      <motion.span
                        whileHover={{ x: 2, y: -2 }}
                        transition={{ type: "spring", stiffness: 400 }}
                        className="inline-flex items-center justify-center w-5 h-5 rounded-full border border-paper/25 group-hover/link:border-paper/60 group-hover/link:bg-paper/10 transition-all duration-300"
                      >
                        <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </motion.span>
                    </a>
                  </div>

                  <p className="text-muted text-xs tracking-widest uppercase">April 2026 — Present</p>

                  <p className="text-paper/65 text-sm leading-relaxed max-w-lg mt-1">
                    Shipping production-grade features and squashing real-world bugs inside a live
                    multi-microservice product — React on the frontend, Spring Boot services backed
                    by PostgreSQL underneath. From triage to deployment: full ownership of backend
                    infrastructure on AWS, rigorous manual QA cycles, and a track record of 50+
                    production fixes that keep the platform running without a hiccup.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 md:max-w-[200px] shrink-0">
                  {["React", "Spring Boot", "PostgreSQL", "AWS", "REST APIs", "Manual QA"].map((t) => (
                    <motion.span key={t} whileHover={{ scale: 1.06 }}
                      className="tag text-xs px-2.5 py-1 border border-paper/15 rounded-full text-paper/75 bg-paper/[0.04]">
                      {t}
                    </motion.span>
                  ))}
                </div>
              </div>

              <div className="h-px bg-paper/10 mb-10" />

              {/* Stats grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col gap-3 p-4 rounded-xl border border-paper/[0.07] bg-paper/[0.02] hover:bg-paper/[0.04] transition-colors duration-300"
                  >
                    <Counter to={stat.value} suffix={stat.suffix} color={stat.color} />
                    <SparkLine color={stat.color} delay={0.4 + i * 0.1} />
                    <AnimatedBar value={stat.value} max={maxVal} color={stat.color} barColor={stat.barColor} delay={0.5 + i * 0.1} />
                    <p className="text-muted text-xs leading-snug">{stat.label}</p>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="mt-10 h-px origin-left"
                style={{ background: "linear-gradient(90deg, #a78bfa, #34d399, #60a5fa, transparent)" }}
              />
            </div>
          </div>
        </Reveal>
      </div>
    </>
  );
}

// ─── Clickable project media (opens modal) ────────────────────────────────────
function ProjectMedia({ project, onOpen }) {
  return (
    <div
      className="relative w-full h-full cursor-pointer"
      onClick={onOpen}
      role="button"
      aria-label={`Watch ${project.title} preview`}
    >
      {project.video ? (
        <video
          className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
          src={project.video}
          poster={project.image}
          autoPlay
          muted
          loop
          playsInline
        />
      ) : (
        <img
          src={project.image}
          alt=""
          className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
        />
      )}

      {/* Play overlay hint */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/30">
        <div className="w-14 h-14 rounded-full bg-paper/20 backdrop-blur-sm border border-paper/30 flex items-center justify-center">
          <svg className="w-5 h-5 text-paper ml-1" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
      </div>
    </div>
  );
}

// ─── Main export ──────────────────────────────────────────────────────────────
export default function FeaturedProjects() {
  const [activeModal, setActiveModal] = useState(null); // holds the project object

  return (
    <section className="bg-ink pb-24">
      {/* ── Professional Experience ── */}
      <ProfessionalExperience />

      {/* ── Featured Projects header strip ── */}
      <Reveal>
        <div className="section-pad border-t hairline pt-6 pb-6 flex items-center justify-between text-xs mt-20 md:mt-32">
          <span className="text-muted tracking-widest2">[ 05 ]</span>
          <span className="hidden md:inline text-muted">Featured Projects</span>
          <span className="text-muted">SELECTED WORK</span>
        </div>
      </Reveal>

      {/* ── Project rows ── */}
      <div className="section-pad space-y-20 md:space-y-32 pt-10">
        {featuredProjects.map((project, i) => {
          const reversed = i % 2 === 1;
          const isLast = i === featuredProjects.length - 1;
          const isApp = project.type === "app";
          const mediaContainerClasses = isApp
            ? "aspect-[9/16] max-w-[280px] sm:max-w-xs mx-auto rounded-3xl border-8 border-[#1f1f1f] shadow-2xl overflow-hidden group"
            : "aspect-video rounded-xl shadow-2xl overflow-hidden group";

          return (
            <Reveal
              key={project.title}
              delay={0.1}
              duration={1.2}
              className="grid md:grid-cols-2 gap-10 md:gap-16 items-center"
            >
              {/* Media — clickable */}
              <div
                className={`w-full ${mediaContainerClasses} ${reversed ? "order-2 md:order-2" : "order-1"}`}
              >
                <ProjectMedia project={project} onOpen={() => setActiveModal(project)} />
              </div>

              {/* Text side */}
              <div className={`${reversed ? "order-1 md:order-1" : "order-2"} flex flex-col gap-6 md:gap-8 justify-center`}>
                <h3 className="font-display uppercase text-3xl md:text-5xl font-medium leading-[1.05] whitespace-pre-line">
                  {project.title}
                </h3>

                {isLast ? (
                  <a
                    href="#contact"
                    className="flex items-center gap-4 text-sm text-paper/85 w-fit hover:text-white transition-colors duration-300 group/link"
                  >
                    <span className="icon-circle group-hover/link:bg-paper group-hover/link:text-ink group-hover/link:scale-110 transition-all duration-500">
                      <ArrowRight />
                    </span>
                    See All Projects
                  </a>
                ) : (
                  <div className="flex flex-col gap-4">
                    {/* Description row */}
                    <div className="flex items-start gap-4">
                      <span className="icon-circle shrink-0 mt-1 shadow-lg">
                        <ArrowRight />
                      </span>
                      <p className="text-muted text-sm md:text-base leading-relaxed max-w-sm">
                        {project.description}
                      </p>
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center gap-3 flex-wrap pl-[3.75rem]">
                      {/* Watch preview */}
                      <button
                        onClick={() => setActiveModal(project)}
                        className="flex items-center gap-2 text-xs text-paper/70 hover:text-paper border border-paper/20 hover:border-paper/50 rounded-full px-4 py-2 transition-all duration-300 hover:bg-paper/5"
                      >
                        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                        Watch preview
                      </button>

                      {/* Live site link — only when project.link exists */}
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-xs text-paper/70 hover:text-paper border border-paper/20 hover:border-paper/50 rounded-full px-4 py-2 transition-all duration-300 hover:bg-paper/5"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                          Visit site
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </Reveal>
          );
        })}
      </div>

      {/* ── Video modal ── */}
      {activeModal && (
        <MediaModal project={activeModal} onClose={() => setActiveModal(null)} />
      )}
    </section>
  );
}
