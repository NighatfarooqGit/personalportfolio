import { motion } from "framer-motion";
import { heroPhotos } from "../data";
import { Sparkle } from "./icons";

const ease = [0.16, 1, 0.3, 1];

const penTipPath =
  "M 20 230 Q 110 180 180 140 C 230 110 260 140 220 290 Q 200 350 250 210 C 280 120 340 120 330 260 C 320 330 360 300 400 230 C 440 160 580 -40 580 80 C 580 180 430 480 390 480 C 360 480 400 330 520 180 C 600 80 800 130 800 130";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen lg:h-screen lg:max-h-screen flex flex-col md:flex-row gap-4 p-3 md:p-4 overflow-hidden bg-ink text-paper"
    >
      {/* Left Card */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease }}
        className="relative w-full md:w-[300px] lg:w-[340px] rounded-2xl bg-[#111] overflow-hidden flex flex-col shrink-0 h-auto md:h-full"
      >
        {/* Floating vertical text */}
        <div className="absolute left-3 top-1/2 -translate-y-1/2 -rotate-90 origin-left text-[9px] tracking-widest text-emerald-400 flex items-center gap-1.5 z-20 whitespace-nowrap uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_6px_#10b981]"></span>
          Available for new projects
        </div>

        {/* Action buttons top right */}
        <div className="absolute top-4 right-4 flex flex-col gap-2 z-20">
          <button className="w-8 h-8 rounded-full bg-ink/50 backdrop-blur-md flex items-center justify-center border border-paper/10 hover:bg-paper/20 transition-colors">
            <Sparkle className="w-3.5 h-3.5 text-paper" />
          </button>
          <button className="w-8 h-8 rounded-full bg-ink/50 backdrop-blur-md flex items-center justify-center border border-paper/10 hover:bg-paper/20 transition-colors">
            <div className="flex gap-[2px]">
              <div className="w-0.5 h-3 bg-paper/80 rounded-sm" />
              <div className="w-0.5 h-3 bg-paper/80 rounded-sm" />
            </div>
          </button>
        </div>

        {/* Image */}
        <div className="relative h-[65%] w-full">
          <img
            src={heroPhotos[0]}
            alt="Nighat Farooq"
            className="w-full h-full object-cover object-top grayscale contrast-110 opacity-80 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-[#111]/40 to-transparent" />
        </div>

        {/* Bottom Content */}
        <div className="relative z-10 p-4 md:p-5 pt-0 flex flex-col justify-end grow">
          <h2 className="text-xl md:text-2xl font-medium mb-1 text-paper">
            Hey, I'm Nighat
          </h2>
          <p className="text-xs text-paper/60 leading-relaxed mb-4 max-w-xs font-light">
            Bridging MERN storefronts with Python-powered body measurement, face
            detection, and smart customization features.
          </p>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="px-4 py-2 bg-paper text-ink rounded-full font-medium text-xs hover:bg-paper/90 transition-colors flex items-center gap-1.5"
            >
              <span className="rotate-45 block leading-none">↗</span> Let's talk
            </a>
            <a
              href="/Nighat_Farooq_CV.pdf"
              download="Nighat_Farooq_CV.pdf"
              className="px-4 py-2 rounded-full font-medium text-xs text-paper flex items-center gap-1.5 hover:bg-paper/10 transition-colors border border-paper/20"
            >
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              Download CV
            </a>
          </div>
        </div>
      </motion.div>

      {/* Right Side */}
      <div className="flex-1 flex flex-col relative py-1 px-2 md:px-4 h-full justify-between">
        {/* Handwriting "n f" Signature */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl h-[350px] pointer-events-none z-0 flex items-center justify-center">
          <svg
            viewBox="0 0 800 500"
            className="w-full h-full opacity-90"
            fill="none"
          >
            <motion.path
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                pathLength: { duration: 1.1, ease: [0.45, 0, 0.55, 1] },
                opacity: { duration: 0.1 },
              }}
              d="M 20 230 Q 110 180 180 140 C 230 110 260 140 220 290 Q 200 350 250 210"
              stroke="url(#nfGradAnimated)"
              strokeWidth="20"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]"
            />
            <motion.path
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                pathLength: { duration: 0.7, ease: "easeInOut", delay: 1.05 },
                opacity: { duration: 0.05, delay: 1.05 },
              }}
              d="M 250 210 C 280 120 340 120 330 260 C 320 330 360 300 400 230"
              stroke="url(#nfGradAnimated)"
              strokeWidth="20"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]"
            />
            <motion.path
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                pathLength: {
                  duration: 1.4,
                  ease: [0.25, 0.1, 0.25, 1],
                  delay: 1.7,
                },
                opacity: { duration: 0.05, delay: 1.7 },
              }}
              d="M 400 230 C 440 160 580 -40 580 80 C 580 180 430 480 390 480 C 360 480 400 330 520 180"
              stroke="url(#nfGradAnimated)"
              strokeWidth="20"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]"
            />
            <motion.path
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                pathLength: { duration: 0.6, ease: "easeOut", delay: 3.05 },
                opacity: { duration: 0.05, delay: 3.05 },
              }}
              d="M 520 180 C 600 80 800 130 800 130"
              stroke="url(#nfGradAnimated)"
              strokeWidth="20"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]"
            />
            <motion.circle
              r="8"
              fill="#ffffff"
              className="drop-shadow-[0_0_12px_rgba(255,255,255,0.9)]"
              initial={{ opacity: 1 }}
              animate={{ opacity: [1, 1, 0] }}
              transition={{ duration: 3.7, times: [0, 0.95, 1] }}
              style={{ offsetPath: `path("${penTipPath}")` }}
            >
              <animate
                attributeName="style"
                values="offset-distance: 0%; offset-distance: 100%"
                dur="3.6s"
                repeatCount="1"
                fill="freeze"
              />
            </motion.circle>
            <defs>
              <linearGradient
                id="nfGradAnimated"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="45%" stopColor="#d4d4d4" />
                <stop offset="80%" stopColor="#737373" />
                <stop offset="100%" stopColor="#262626" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Social Links (no theme toggle) */}
        <div className="absolute right-2 md:right-3 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-30 hidden md:flex items-center">
          <div className="w-4 h-[1px] bg-paper/20" />

          <a
            href="https://github.com/nighatfarooq-git"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="w-8 h-8 rounded-full flex items-center justify-center border backdrop-blur-md transition-all duration-300 shadow-sm bg-ink/40 border-paper/15 text-paper/80 hover:text-paper"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              />
            </svg>
          </a>

          <a
            href="https://www.linkedin.com/in/nighat-farooq-7a5651276"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="w-8 h-8 rounded-full flex items-center justify-center border backdrop-blur-md transition-all duration-300 shadow-sm bg-ink/40 border-paper/15 text-paper/80 hover:text-paper"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
            </svg>
          </a>
        </div>

        {/* Circular Scroll Badge */}
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="absolute bottom-3 right-3 md:bottom-6 md:right-6 w-20 h-20 rounded-full border flex items-center justify-center backdrop-blur-sm z-20 hidden md:flex border-emerald-500/20 bg-ink/30"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 w-full h-full"
          >
            <svg
              viewBox="0 0 100 100"
              className="absolute inset-0 w-full h-full"
            >
              <path
                id="circlePath"
                d="M 50, 50 m -40, 0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0"
                fill="none"
              />
              <text className="text-[7px] uppercase tracking-widest font-mono fill-emerald-400 font-semibold">
                <textPath href="#circlePath" startOffset="0%">
                  Available for work • Available for work •
                </textPath>
              </text>
            </svg>
          </motion.div>
          <span className="text-[7px] uppercase tracking-[0.15em] text-center font-mono relative z-10 text-paper/80">
            Scroll
            <br />
            to
            <br />
            explore
          </span>
        </motion.div>

        {/* Main Headline */}
        <div className="flex-1 flex flex-col justify-center relative z-10 my-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease }}
            className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-medium leading-[1.1] tracking-tight max-w-3xl"
          >
            Full-Stack <br className="hidden md:block" />
            <span className="inline-flex items-center justify-center px-3.5 py-1 border border-paper/30 bg-paper/5 text-paper backdrop-blur-md rounded-full md:mx-2 align-middle my-1 md:my-0 text-[0.8em]">
              &amp; Applied AI
            </span>
            <br className="hidden md:block" />
            Engineer
          </motion.h1>
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8, delay: 0.6, ease }}
          className="flex items-center gap-8 border-t border-paper/10 pt-3 pb-1 z-10"
        >
          <div>
            <p className="text-xl md:text-2xl font-medium font-display">MERN</p>
            <p className="text-[9px] md:text-[10px] uppercase tracking-wider mt-0.5 text-paper/50">
              Storefronts
            </p>
          </div>
          <div>
            <p className="text-xl md:text-2xl font-medium font-display">
              Python
            </p>
            <p className="text-[9px] md:text-[10px] uppercase tracking-wider mt-0.5 text-paper/50">
              Powered AI
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
