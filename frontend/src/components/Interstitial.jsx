import { useEffect, useRef } from "react";
import gsap from "gsap";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from "framer-motion";
import { interstitialImage } from "../data";
import { ArrowRight, Sparkle } from "./icons";

// ─── Motion pattern ─────────────────────────────────────────────────────────
// One shared easing/duration/blur system, reused everywhere below so every
// transition in this section reads as part of the same sleek, modern motion
// language instead of a grab-bag of ad-hoc curves.
const EASE_OUT = [0.16, 1, 0.3, 1]; // decelerate, no overshoot — framer
const EASE_IN_OUT = [0.65, 0, 0.35, 1]; // symmetric ease — framer
const GEASE_OUT = "power2.out"; // gsap equivalent: settle, no bounce
const GEASE_IN = "power2.in"; // gsap equivalent: accelerate away
const GEASE_INOUT = "power2.inOut";
const DUR = { xs: 0.25, sm: 0.4, md: 0.6, lg: 0.9, xl: 1.2 };
const BLUR = { sm: "4px", md: "8px", lg: "12px" };

// ─── Gallery cards — all three projects interleaved ───────────────────────────
// Order: Wardrova → Restaurant → FabStitch → repeat, so the fan always shows
// variety and the cycling never feels like a single-project reel.
const galleryCards = [
  {
    src: "/images/war1.png",
    title: "Wardrova — Configurator",
    format: "landscape",
    project: "wardrova",
  },
  {
    src: "/images/res1.png",
    title: "Restaurant — Ordering",
    format: "landscape",
    project: "restaurant",
  },
  {
    src: "/images/fab1.jpeg",
    title: "FabStitch — Mobile App",
    format: "portrait",
    project: "fabstitch",
  },
  {
    src: "/images/war3.png",
    title: "Wardrova — Interface",
    format: "landscape",
    project: "wardrova",
  },
  {
    src: "/images/res2.png",
    title: "Restaurant — Menu",
    format: "landscape",
    project: "restaurant",
  },
  {
    src: "/images/fab2.jpeg",
    title: "FabStitch — Tailoring",
    format: "portrait",
    project: "fabstitch",
  },
  {
    src: "/images/war5.png",
    title: "Wardrova — Customization",
    format: "landscape",
    project: "wardrova",
  },
  {
    src: "/images/res3.png",
    title: "Restaurant — Dashboard",
    format: "landscape",
    project: "restaurant",
  },
  {
    src: "/images/fab3.jpeg",
    title: "FabStitch — Fabric Hub",
    format: "portrait",
    project: "fabstitch",
  },
  {
    src: "/images/war7.png",
    title: "Wardrova — Storefront",
    format: "landscape",
    project: "wardrova",
  },
  {
    src: "/images/res4.png",
    title: "Restaurant — Experience",
    format: "landscape",
    project: "restaurant",
  },
  {
    src: "/images/fab4.jpeg",
    title: "FabStitch — AI Design",
    format: "portrait",
    project: "fabstitch",
  },
  {
    src: "/images/war9.png",
    title: "Wardrova — Collection",
    format: "landscape",
    project: "wardrova",
  },
  {
    src: "/images/war10.png",
    title: "Wardrova — Product View",
    format: "landscape",
    project: "wardrova",
  },
  {
    src: "/images/war11.png",
    title: "Wardrova — Details",
    format: "landscape",
    project: "wardrova",
  },
  {
    src: "/images/wa12.png",
    title: "Wardrova — Experience",
    format: "landscape",
    project: "wardrova",
  },
];

export default function Interstitial() {
  const containerRef = useRef(null);
  const sequenceRef = useRef(null);
  const cardRefs = useRef([]);
  const titleRef = useRef(null);
  const introRef = useRef(null);

  useEffect(() => {
    const cards = cardRefs.current.filter(Boolean);
    if (!sequenceRef.current || !cards.length) return undefined;

    const fan = [
      { x: -220, y: 25, rotation: -13, scale: 0.9 },
      { x: -105, y: -35, rotation: -6, scale: 0.96 },
      { x: 15, y: 0, rotation: 2, scale: 1 },
      { x: 125, y: 35, rotation: 8, scale: 0.95 },
      { x: 235, y: -15, rotation: 14, scale: 0.88 },
    ];
    const edges = [
      { x: -760, y: -90, rotation: -24 },
      { x: 680, y: -300, rotation: 20 },
      { x: 110, y: 560, rotation: -16 },
      { x: -640, y: 380, rotation: 22 },
      { x: 760, y: 220, rotation: -20 },
    ];

    let timeline;
    const removeHoverHandlers = [];
    const context = gsap.context(() => {
      const visibleCards = cards.slice(0, 5);
      const setCardAsset = (card, asset) => {
        const image = card.querySelector("img");
        const label = card.querySelector("span");
        const isPortrait = asset.format === "portrait";

        image.src = asset.src;
        image.alt = asset.title;
        image.style.objectFit = isPortrait ? "contain" : "cover";
        label.textContent = asset.title;
        gsap.set(card, {
          width: isPortrait ? "27%" : "58%",
          height: isPortrait ? "78%" : "72%",
        });
      };

      gsap.set(cards, {
        autoAlpha: 0,
        transformOrigin: "50% 50%",
        willChange: "transform, filter",
      });
      gsap.set(visibleCards, { autoAlpha: 1, filter: `blur(${BLUR.md})` });
      timeline = gsap.timeline({ paused: true, delay: 0.15 });
      timeline.call(() => {
        visibleCards.forEach((card, index) =>
          setCardAsset(card, galleryCards[index]),
        );
      });
      timeline.set(cards, {
        autoAlpha: 0,
        x: 0,
        y: 0,
        scale: 1,
        rotation: 0,
        zIndex: 0,
        filter: `blur(${BLUR.md})`,
      });
      timeline.set(visibleCards, { autoAlpha: 1 });
      timeline.set(titleRef.current, { x: 0, y: 0, scale: 1 });
      timeline.set(introRef.current, { autoAlpha: 1 });

      // Entrance: cards settle in from just off-frame with a light blur —
      // no wide edge-to-center travel, so the opening beat feels tighter.
      visibleCards.forEach((card, index) => {
        timeline.fromTo(
          card,
          {
            x: edges[index].x * 0.25,
            y: edges[index].y * 0.25,
            rotation: edges[index].rotation * 0.5,
            scale: 0.94,
            filter: `blur(${BLUR.lg})`,
          },
          {
            ...fan[index],
            filter: "blur(0px)",
            duration: DUR.lg,
            ease: GEASE_OUT,
          },
          index * 0.09,
        );
      });

      // Every opening card gets an uninterrupted foreground beat — a single
      // gentle lift, no snap-back, so the sequence reads as one continuous move.
      visibleCards.forEach((card, index) => {
        timeline
          .set(card, { zIndex: 20 + index }, "+=0.35")
          .to(card, {
            x: fan[index].x * 0.4,
            y: fan[index].y * 0.4,
            rotation: fan[index].rotation * 0.35,
            scale: fan[index].scale * 1.04,
            duration: DUR.sm,
            ease: GEASE_OUT,
          })
          .to(card, { ...fan[index], duration: DUR.sm, ease: GEASE_OUT });
      });

      for (
        let beat = 0;
        beat < galleryCards.length - visibleCards.length;
        beat += 1
      ) {
        const cardIndex = beat % visibleCards.length;
        const card = visibleCards[cardIndex];
        const target = fan[(cardIndex + beat + 2) % fan.length];
        timeline
          .to(
            card,
            {
              scale: target.scale * 0.92,
              filter: `blur(${BLUR.md})`,
              opacity: 0.55,
              duration: DUR.xs,
              ease: GEASE_IN,
            },
            "+=1.05",
          )
          .call(() => {
            setCardAsset(card, galleryCards[visibleCards.length + beat]);
          })
          .set(card, { zIndex: 40 + beat })
          .to(card, {
            ...target,
            scale: target.scale,
            filter: "blur(0px)",
            opacity: 1,
            duration: DUR.md,
            ease: GEASE_OUT,
          });
      }

      const finalCard = visibleCards[4];
      timeline
        .to(
          visibleCards.filter((card) => card !== finalCard),
          {
            autoAlpha: 0,
            scale: 0.86,
            filter: `blur(${BLUR.md})`,
            duration: DUR.md,
            ease: GEASE_INOUT,
            stagger: 0.05,
          },
        )
        .set(finalCard, { zIndex: 10 })
        .call(() => {
          setCardAsset(finalCard, {
            src: interstitialImage,
            title: "Wardrova — Configurator",
            format: "landscape",
          });
        })
        .to(
          finalCard,
          {
            x: 0,
            y: 0,
            rotation: 0,
            scale: 1.5,
            filter: "blur(0px)",
            duration: DUR.xl,
            ease: GEASE_INOUT,
          },
          "<",
        )
        .to(
          titleRef.current,
          { y: -110, scale: 0.8, duration: DUR.lg, ease: GEASE_INOUT },
          "<0.1",
        )
        .to(
          introRef.current,
          { autoAlpha: 0, duration: DUR.sm, ease: GEASE_OUT },
          "<0.3",
        )
        .to(finalCard, { scale: 1.62, duration: DUR.md, ease: GEASE_INOUT });

      cards.forEach((card) => {
        const image = card.querySelector("img");
        let restingScale = 1;

        const handleEnter = () => {
          restingScale = Number(gsap.getProperty(card, "scale")) || 1;
          timeline.pause();
          gsap.to(card, {
            scale: restingScale * 1.03,
            zIndex: 100,
            duration: DUR.sm,
            ease: GEASE_OUT,
          });
          gsap.to(image, {
            scale: 1.03,
            filter: "grayscale(0) contrast(1.02) brightness(1.03)",
            duration: DUR.sm,
            ease: GEASE_OUT,
          });
        };

        const handleMove = (event) => {
          const bounds = card.getBoundingClientRect();
          const x = (event.clientX - bounds.left) / bounds.width - 0.5;
          const y = (event.clientY - bounds.top) / bounds.height - 0.5;
          gsap.to(card, {
            rotationX: -y * 4,
            rotationY: x * 4,
            duration: DUR.sm,
            ease: GEASE_OUT,
          });
        };

        const handleLeave = () => {
          gsap.to(card, {
            scale: restingScale,
            rotationX: 0,
            rotationY: 0,
            duration: DUR.md,
            ease: GEASE_OUT,
            onComplete: () => timeline.resume(),
          });
          gsap.to(image, {
            scale: 1,
            filter: "grayscale(1) contrast(1.25)",
            duration: DUR.md,
            ease: GEASE_OUT,
          });
        };

        card.addEventListener("pointerenter", handleEnter);
        card.addEventListener("pointermove", handleMove);
        card.addEventListener("pointerleave", handleLeave);
        removeHoverHandlers.push(() => {
          card.removeEventListener("pointerenter", handleEnter);
          card.removeEventListener("pointermove", handleMove);
          card.removeEventListener("pointerleave", handleLeave);
        });
      });
    }, sequenceRef);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          timeline.restart();
        } else {
          timeline.pause();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(sequenceRef.current);

    return () => {
      observer.disconnect();
      removeHoverHandlers.forEach((removeHandler) => removeHandler());
      context.revert();
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const rawScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.94, 1, 0.97]);
  const scale = useSpring(rawScale, { stiffness: 120, damping: 24 });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e) => {
    const { left, top, width, height } =
      e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - left) / width - 0.5);
    mouseY.set((e.clientY - top) / height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [3, -3]), {
    stiffness: 150,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-3, 3]), {
    stiffness: 150,
    damping: 24,
  });

  const btnX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 200,
    damping: 20,
  });
  const btnY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-8, 8]), {
    stiffness: 200,
    damping: 20,
  });

  // Word entrance: a light rise + blur-in, no rotateX flip — reads as
  // crisp and modern rather than a dramatic film-title reveal.
  const wordVariants = {
    hidden: { y: "40%", opacity: 0, filter: `blur(${BLUR.sm})` },
    visible: (i) => ({
      y: "0%",
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        duration: DUR.lg,
        ease: EASE_OUT,
        delay: 0.9 + i * 0.1,
      },
    }),
  };

  return (
    <section
      ref={containerRef}
      className="bg-ink py-16 md:py-28 overflow-hidden perspective-1000"
    >
      <motion.div
        style={{ scale }}
        className="section-pad relative z-10"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <motion.div
          initial={{
            clipPath: "inset(8% 4% 8% 4% round 24px)",
            opacity: 0,
            filter: "brightness(0.55)",
          }}
          whileInView={{
            clipPath: "inset(0% 0% 0% 0% round 12px)",
            opacity: 1,
            filter: "brightness(1)",
          }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: DUR.xl, ease: EASE_OUT }}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="relative rounded-xl overflow-hidden aspect-[16/10] sm:aspect-[16/9] md:aspect-[21/9] border border-paper/15 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] group"
        >
          {/* Soft vignette — lighter so the imagery still reads through */}
          <div className="absolute inset-0 pointer-events-none z-30 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(0,0,0,0.55)_100%)]" />

          {/* Letterbox bars — quick, understated reveal */}
          <motion.div
            initial={{ height: "6%" }}
            whileInView={{ height: "0%" }}
            viewport={{ once: true }}
            transition={{ duration: DUR.lg, delay: 0.3, ease: EASE_OUT }}
            className="absolute top-0 inset-x-0 bg-black z-40 pointer-events-none"
          />
          <motion.div
            initial={{ height: "6%" }}
            whileInView={{ height: "0%" }}
            viewport={{ once: true }}
            transition={{ duration: DUR.lg, delay: 0.3, ease: EASE_OUT }}
            className="absolute bottom-0 inset-x-0 bg-black z-40 pointer-events-none"
          />

          {/* Light sweep — a single quiet pass, low opacity */}
          <motion.div
            initial={{ x: "-100%", opacity: 0 }}
            whileInView={{ x: "100%", opacity: [0, 0.3, 0] }}
            viewport={{ once: true }}
            transition={{ duration: DUR.xl, delay: 0.2, ease: EASE_IN_OUT }}
            className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-cyan-100/10 to-transparent -skew-x-12 z-30 pointer-events-none"
          />

          {/* Banner Images Sequence Layer */}
          <div
            ref={sequenceRef}
            className="absolute inset-0 pointer-events-none z-20 hidden md:block"
          >
            {galleryCards.map((card, idx) => (
              <div
                key={card.title}
                ref={(element) => {
                  cardRefs.current[idx] = element;
                }}
                className={`pointer-events-auto absolute left-1/2 top-1/2 ${card.format === "portrait" ? "h-[78%] w-[27%]" : "h-[72%] w-[58%]"} -translate-x-1/2 -translate-y-1/2 cursor-pointer overflow-hidden rounded-lg border border-paper/20 bg-ink p-1.5 shadow-[0_20px_45px_rgba(0,0,0,0.45)] transition-shadow duration-300 hover:shadow-[0_20px_45px_rgba(0,0,0,0.6)] will-change-transform`}
              >
                <img
                  src={card.src}
                  alt={card.title}
                  className={`h-full w-full ${card.format === "portrait" ? "object-contain" : "object-cover"} grayscale contrast-125`}
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/50 to-transparent p-3 text-center">
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.18em] text-paper/90">
                    {card.title}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Cinematic Title & CTA Entry */}
          <div
            ref={titleRef}
            className="pointer-events-none absolute inset-0 z-30 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 px-6 text-center select-none"
          >
            <div className="overflow-hidden">
              <motion.h2
                custom={0}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={wordVariants}
                className="font-display uppercase text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-paper drop-shadow-2xl"
              >
                Scalable
              </motion.h2>
            </div>

            <motion.div
              ref={introRef}
              style={{ x: btnX, y: btnY }}
              initial={{ scale: 0.9, opacity: 0, filter: `blur(${BLUR.sm})` }}
              whileInView={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
              viewport={{ once: true }}
              transition={{ duration: DUR.md, delay: 1.15, ease: EASE_OUT }}
              className="pointer-events-auto order-last md:order-none"
            >
              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: DUR.xs, ease: EASE_OUT }}
                href="#contact"
                className="relative group flex items-center gap-3 px-7 py-3.5 rounded-full bg-paper text-ink font-medium text-sm tracking-wider uppercase overflow-hidden shadow-[0_0_20px_rgba(255,255,255,0.12)] transition-shadow duration-300 hover:shadow-[0_0_28px_rgba(255,255,255,0.22)]"
              >
                <span className="relative z-10 flex items-center gap-2.5">
                  <Sparkle className="w-4 h-4 text-ink animate-spin-slow" />
                  Get Started
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300 ease-out" />
                </span>
              </motion.a>
            </motion.div>

            <div className="overflow-hidden flex flex-col items-center md:items-start">
              <motion.h2
                custom={1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={wordVariants}
                className="font-display uppercase text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-paper leading-none drop-shadow-2xl"
              ></motion.h2>
              <motion.h2
                custom={2}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={wordVariants}
                className="font-display uppercase text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-paper/70 leading-none drop-shadow-2xl"
              >
                Products
              </motion.h2>
            </div>
          </div>

          <div className="absolute bottom-4 left-6 right-6 z-30 hidden sm:flex justify-between items-center text-[11px] font-mono uppercase tracking-widest text-paper/40 border-t border-paper/10 pt-3">
            <span>[ Web + Mobile Applications ]</span>
            <span>[ Production-Ready AI ]</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
