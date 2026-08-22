import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { heroPhotos } from "../data";
import { Menu } from "./icons";

export default function Preloader({ onDone }) {
  const [pct, setPct] = useState(0);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = performance.now();
    const duration = 2200;
    let raf;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      setPct(Math.round(t * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), 250);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setPhotoIndex((i) => (i + 1) % heroPhotos.length);
    }, 550);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!visible) {
      const t = setTimeout(onDone, 700);
      return () => clearTimeout(t);
    }
  }, [visible, onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] bg-ink flex flex-col overflow-hidden"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* top bar echo */}
          <div className="section-pad flex items-center justify-between pt-8 pb-6 relative z-10 pointer-events-none">
            <div className="w-9 h-9 flex items-center justify-center text-paper">
              <Menu />
            </div>
            
            <div className="text-center leading-[0.95] absolute left-1/2 -translate-x-1/2 w-max">
              <p className="font-display font-semibold text-sm tracking-wide">
                NIGHAT FAROOQ
              </p>
              <p className="text-xs md:text-sm text-paper/60 uppercase tracking-wider font-mono mt-1">
                MERN stack Developer | AI-Infused Software Engineer
              </p>
            </div>
            
            <div className="flex items-center gap-6 opacity-80">
              <div className="hidden md:block text-right leading-tight invisible">
                <p className="text-sm">Rawalpindi, PK</p>
                <p className="text-xs">[ Open To Work ]</p>
              </div>
              <div className="pill pill-solid">Let&apos;s Talk</div>
            </div>
          </div>

          {/* shuffling photo stack */}
          <div className="flex-1 relative flex items-center justify-center">
            <div className="absolute w-[19rem] h-[19rem] rounded-full border border-paper/5" />
            <div className="relative w-56 h-64">
              {[0, 1, 2].map((offset) => (
                <motion.div
                  key={offset}
                  className="absolute inset-0 rounded-sm overflow-hidden shadow-2xl"
                  style={{ zIndex: 3 - offset }}
                  animate={{
                    rotate: offset === 0 ? 0 : offset % 2 === 0 ? 6 : -6,
                    scale: 1 - offset * 0.04,
                    x: offset === 0 ? 0 : offset % 2 === 0 ? 10 : -10,
                  }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                >
                  <img
                    src={heroPhotos[(photoIndex + offset) % heroPhotos.length]}
                    alt=""
                    className="w-full h-full object-cover grayscale"
                  />
                </motion.div>
              ))}
            </div>
            <div className="absolute inset-x-0 flex flex-col gap-4">
              <span className="h-px w-full bg-paper/15" />
              <div className="overflow-hidden">
                <motion.div
                  className="flex whitespace-nowrap"
                  animate={{ x: ["0%", "-50%"] }}
                  transition={{
                    duration: 14,
                    ease: "linear",
                    repeat: Infinity,
                  }}
                >
                  {[0, 1].map((rep) => (
                    <h2
                      key={rep}
                      className="font-display font-medium uppercase text-[clamp(2rem,6vw,4.5rem)] text-paper/10 tracking-tight select-none pr-10"
                    >
                      Nighat Farooq Software
                      Engineer&nbsp;&nbsp;•&nbsp;&nbsp;Nighat Farooq Software
                      Engineer&nbsp;&nbsp;•
                    </h2>
                  ))}
                </motion.div>
              </div>
              <span className="h-px w-full bg-paper/15" />
            </div>
          </div>

          {/* percentage + progress bar */}
          <div className="section-pad pb-8">
            <p className="font-display text-6xl md:text-7xl font-light tabular-nums">
              {pct}%
            </p>
            <div className="h-[2px] bg-paper/15 mt-6 w-full overflow-hidden">
              <motion.div
                className="h-full bg-paper"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
