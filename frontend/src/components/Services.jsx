import { useMemo } from "react";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { services, skillCategories } from "../data";
import { ArrowRight, Sparkle, ServiceGlyph } from "./icons";

/* ─── Extract all skills with icons into two rows ─── */
const allSkills = skillCategories.flatMap((cat) =>
  cat.skills
    .filter((s) => s.icon)
    .map((s) => ({
      name: s.name,
      src: `/images/${s.icon}`,
      color: cat.hexColor,
      category: cat.title,
    })),
);

const row1Skills = allSkills.filter((_, i) => i % 2 === 0);
const row2Skills = allSkills.filter((_, i) => i % 2 !== 0);

/* ─── Marquee Banner Row ─── */
function MarqueeBanner({ skills, direction = "left", speed = 35 }) {
  // Duplicate enough times to ensure seamless loop
  const repeated = useMemo(
    () => [...skills, ...skills, ...skills, ...skills],
    [skills],
  );
  const animDuration = (skills.length * speed) / 10;

  return (
    <div className="relative overflow-hidden group/marquee">
      {/* Edge fades */}
      <div className="absolute left-0 top-0 bottom-0 w-24 md:w-40 z-10 pointer-events-none bg-gradient-to-r from-ink via-ink/80 to-transparent" />
      <div className="absolute right-0 top-0 bottom-0 w-24 md:w-40 z-10 pointer-events-none bg-gradient-to-l from-ink via-ink/80 to-transparent" />

      <motion.div
        className="flex items-center gap-6 md:gap-8 w-max"
        animate={{ x: direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"] }}
        transition={{
          x: {
            duration: animDuration,
            repeat: Infinity,
            ease: "linear",
          },
        }}
        style={{ willChange: "transform" }}
      >
        {repeated.map((skill, i) => (
          <div
            key={`${skill.name}-${i}`}
            className="flex-shrink-0 group/card relative"
          >
            {/* Glassmorphic card */}
            <div
              className="relative flex items-center gap-3 md:gap-4 px-5 py-3.5 md:px-7 md:py-4 rounded-xl border border-paper/[0.08] backdrop-blur-sm transition-all duration-500 cursor-default
                         hover:border-paper/20 hover:scale-105 hover:shadow-[0_0_40px_rgba(248,248,248,0.06)]"
              style={{
                background:
                  "linear-gradient(135deg, rgba(28,28,28,0.6), rgba(13,13,13,0.8))",
              }}
            >
              {/* Colored rim glow on hover */}
              <div
                className="absolute inset-0 rounded-xl opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `linear-gradient(135deg, ${skill.color.replace(/[\d.]+\)$/, "0.08)")} 0%, transparent 60%)`,
                  boxShadow: `inset 0 0 30px ${skill.color.replace(/[\d.]+\)$/, "0.05)")}, 0 0 20px ${skill.color.replace(/[\d.]+\)$/, "0.08)")}`,
                }}
              />

              {/* Logo */}
              <div className="relative w-8 h-8 md:w-10 md:h-10 flex-shrink-0">
                <img
                  src={skill.src}
                  alt={skill.name}
                  className="w-full h-full object-contain drop-shadow-[0_0_8px_rgba(248,248,248,0.1)] transition-transform duration-500 group-hover/card:scale-110"
                  loading="lazy"
                  draggable={false}
                />
              </div>

              {/* Name */}
              <span className="text-xs md:text-sm font-mono uppercase tracking-[0.15em] text-paper/50 font-medium whitespace-nowrap transition-colors duration-500 group-hover/card:text-paper/90 select-none">
                {skill.name}
              </span>

              {/* Subtle dot indicator */}
              <div
                className="w-1.5 h-1.5 rounded-full flex-shrink-0 opacity-40 group-hover/card:opacity-90 transition-opacity duration-500"
                style={{
                  backgroundColor: skill.color.replace(/[\d.]+\)$/, "0.8)"),
                }}
              />
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

function ServiceCard({ s, index, className = "" }) {
  return (
    <Reveal
      delay={index * 0.1}
      duration={1}
      className={`border hairline p-6 md:p-10 flex flex-col justify-between group hover:bg-paper/[0.04] transition-all duration-700 ease-out cursor-pointer ${className}`}
    >
      <div className="flex items-start justify-between">
        <span className="text-paper/40 group-hover:text-paper group-hover:scale-110 transition-all duration-500 origin-top-left">
          <ServiceGlyph index={index} />
        </span>
        <span className="icon-circle w-10 h-10 group-hover:bg-paper group-hover:text-ink group-hover:-rotate-45 transition-all duration-500">
          <ArrowRight className="w-4 h-4" />
        </span>
      </div>
      <div>
        <h3 className="font-display text-xl md:text-2xl mt-12 mb-6 whitespace-pre-line leading-snug group-hover:text-white transition-colors duration-300">
          {s.name.replace(" & ", " &\n")}
        </h3>
        <div className="flex flex-wrap gap-2">
          {s.tags.map((t, i) => (
            <span
              key={t}
              className="tag group-hover:border-paper/30 group-hover:text-paper transition-all duration-500"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

export default function Services() {
  return (
    <section id="services" className="bg-ink">
      <SectionHeader index="02" center="Skills" />

      <div className="section-pad pt-10 pb-2 flex items-center justify-between gap-10">
        <Reveal>
          <h2 className="font-display uppercase text-2xl md:text-3xl font-medium tracking-tight">
            The Skills That Ensure Your Success
          </h2>
        </Reveal>
        <Reveal delay={0.2} className="text-paper/30 hidden md:block shrink-0">
          <Sparkle className="w-6 h-6" />
        </Reveal>
      </div>

      {/* ══════ ANIMATED SKILL BANNERS ══════ */}
      <div className="relative mt-14 mb-14 py-8 overflow-hidden">
        {/* Atmospheric glow behind banners */}
        <motion.div
          className="absolute pointer-events-none z-0"
          style={{
            width: "60vw",
            height: "100%",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            background:
              "radial-gradient(ellipse at center, rgba(59,130,246,0.04) 0%, rgba(168,85,247,0.02) 40%, transparent 70%)",
          }}
          animate={{ scale: [1, 1.1, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Row 1 – scrolls left */}
        <div className="relative z-[1] mb-5">
          <MarqueeBanner skills={row1Skills} direction="left" speed={40} />
        </div>

        {/* Row 2 – scrolls right */}
        <div className="relative z-[1]">
          <MarqueeBanner skills={row2Skills} direction="right" speed={45} />
        </div>

        {/* Subtle scan-line overlay */}
        <div
          className="absolute inset-0 pointer-events-none z-[2] opacity-[0.015]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(248,248,248,0.4) 2px, rgba(248,248,248,0.4) 3px)",
          }}
        />
      </div>
    </section>
  );
}
