import { motion } from "framer-motion";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { ArrowRight, Plus, Sparkle } from "./icons";

const mernPoints = [
  "Shipped live production features at Thathal ITS using React, Spring Boot, and PostgreSQL under full QA and active client cycles.",
  "Engineered complete platforms like FabStitch and Wardrova across React, React Native, Node.js, Express, MongoDB, and MySQL.",
  "Comfortable driving end-to-end features—from database schemas and REST APIs to responsive, modern user interfaces.",
];

const aiPoints = [
  "Integrated AI-driven body measurement extraction using MediaPipe, OpenCV, and Python (FastAPI) for a tailoring marketplace.",
  "Leveraged TensorFlow and Hugging Face models alongside interactive 3D visualizations (Three.js) inside functional product interfaces.",
  "Treat AI as a core, reliable product capability—ensuring models meet the same quality, latency, and testing standards as standard backend services.",
];

// Set this to your company site if you'd like the name to link out.
// Leave as null to render plain, non-linked text.
const COMPANY_URL = null; // e.g. "https://thathalits.com"

export default function About() {
  return (
    <section id="about" className="bg-ink text-paper overflow-hidden">
      <SectionHeader index="01" center="About" right="MERN + AI" />

      {/* Condensed Bio */}
      <div className="section-pad pt-14 pb-16">
        <Reveal>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="max-w-3xl mx-auto text-center text-paper/90 text-lg md:text-xl leading-relaxed font-normal"
          >
            I&apos;m an{" "}
            <span className="text-paper font-semibold">
              Application Developer
            </span>{" "}
            focused on practical, high-impact web and mobile products—full-stack
            engineering paired with applied AI. Currently an{" "}
            <span className="text-paper font-semibold">
              Associate Software Engineer at{" "}
              {COMPANY_URL ? (
                <a
                  href={COMPANY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 decoration-paper/40 hover:decoration-paper transition-colors"
                >
                  Thathal ITS
                </a>
              ) : (
                "Thathal ITS"
              )}
            </span>
            , shipping live production code with React, Spring Boot, and
            PostgreSQL—while building side projects that fold in computer
            vision, 3D, and ML to turn standard web products into intelligent
            experiences.
          </motion.p>

          {/* Decorative animated accent */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="h-px w-24 bg-paper/30 mx-auto mt-8 origin-center"
          />

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex justify-center mt-6"
          >
            <motion.span
              animate={{ y: [0, -4, 0] }}
              transition={{
                repeat: Infinity,
                duration: 2.2,
                ease: "easeInOut",
              }}
            >
              <Sparkle className="w-4 h-4 text-paper/40" />
            </motion.span>
          </motion.div>
        </Reveal>
      </div>

      {/* Why MERN + AI Grid */}
      <div className="section-pad grid md:grid-cols-2 border-t hairline">
        <Reveal className="border-b md:border-b-0 md:border-r hairline p-8 md:p-10 flex flex-col justify-between gap-6 group hover:bg-white/[0.02] transition-colors duration-300">
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <span className="eyebrow tracking-wider text-xs uppercase text-paper/60">
                Full-Stack Engineering
              </span>
              <motion.span
                whileHover={{ x: 4, y: -4 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="icon-circle w-9 h-9 flex items-center justify-center border border-paper/20 rounded-full"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </motion.span>
            </div>
            <h3 className="font-display uppercase text-2xl md:text-3xl font-medium leading-tight tracking-tight">
              Full-Stack <br /> Core
            </h3>
            <ul className="flex flex-col gap-4 mt-2">
              {mernPoints.map((point, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex gap-3 text-sm text-muted leading-relaxed"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-paper/50 mt-2 shrink-0" />
                  {point}
                </motion.li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-paper/10">
            {[
              "React",
              "React Native",
              "Spring Boot",
              "Node.js",
              "PostgreSQL",
              "MongoDB",
              "AWS",
            ].map((t) => (
              <motion.span
                key={t}
                whileHover={{ scale: 1.05 }}
                className="tag text-xs px-2.5 py-1 border border-paper/15 rounded-full text-paper/80 bg-paper/5"
              >
                {t}
              </motion.span>
            ))}
          </div>
        </Reveal>

        <Reveal
          delay={0.12}
          className="p-8 md:p-10 flex flex-col justify-between gap-6 group hover:bg-white/[0.02] transition-colors duration-300"
        >
          <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <span className="eyebrow tracking-wider text-xs uppercase text-paper/60">
                AI & Computer Vision Integration
              </span>
              <motion.div
                animate={{ rotate: [0, 15, -15, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 4,
                  ease: "easeInOut",
                }}
              >
                <Sparkle className="w-5 h-5 text-paper/40" />
              </motion.div>
            </div>
            <h3 className="font-display uppercase text-2xl md:text-3xl font-medium leading-tight tracking-tight">
              Applied <br /> AI Features
            </h3>
            <ul className="flex flex-col gap-4 mt-2">
              {aiPoints.map((point, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex gap-3 text-sm text-muted leading-relaxed"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-paper/50 mt-2 shrink-0" />
                  {point}
                </motion.li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-paper/10">
            {[
              "FastAPI",
              "TensorFlow",
              "OpenCV",
              "MediaPipe",
              "Hugging Face",
              "Three.js",
              "Python",
            ].map((t) => (
              <motion.span
                key={t}
                whileHover={{ scale: 1.05 }}
                className="tag text-xs px-2.5 py-1 border border-paper/15 rounded-full text-paper/80 bg-paper/5"
              >
                {t}
              </motion.span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
