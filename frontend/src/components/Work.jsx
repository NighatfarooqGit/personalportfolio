import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { workThumbs } from "../data";

export default function Work() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "start 0.25"],
  });
  const revealClip = useTransform(
    scrollYProgress,
    (v) => `inset(0 ${Math.max(0, 100 - v * 100)}% 0 0)`,
  );

  return (
    <section id="work" className="bg-ink" ref={ref}>
      <SectionHeader index="03" center="Work" />

      <div className="section-pad pt-10 pb-10 relative select-none">
        <h2 className="font-display uppercase text-mega font-semibold text-paper/15 leading-none">
          Portfolio
        </h2>
        <motion.h2
          style={{ clipPath: revealClip }}
          className="font-display uppercase text-mega font-semibold text-paper leading-none absolute inset-0 section-pad pt-0"
        >
          Portfolio
        </motion.h2>
      </div>
    </section>
  );
}
