import { useState } from "react";
import Reveal from "./Reveal";
import { profile } from "../data";
import { ArrowUpRight, Github, Linkedin } from "./icons";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    if (profile.email) {
      navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <footer id="contact" className="bg-ink relative overflow-hidden text-paper">
      <div className="section-pad pt-24 pb-16 max-w-5xl mx-auto px-6">
        <Reveal>
          <h2 className="font-display uppercase text-display font-medium leading-[0.95] text-4xl sm:text-6xl lg:text-7xl mb-12">
            Let&apos;s Build
            <br />
            Your Next Idea
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="flex flex-col gap-8 max-w-3xl">
          {/* Direct Email & Phone Section */}
          <div>
            <p className="text-paper/40 text-xs font-mono uppercase tracking-widest mb-3">
              Direct Email & Phone Contact
            </p>

            <div className="flex flex-col gap-3">
              {/* Email Pill with Copy Button */}
              <div className="bg-[#18181b] border border-paper/10 rounded-2xl p-3 sm:p-4 flex items-center justify-between gap-4">
                <a
                  href={`mailto:${profile.email}`}
                  className="font-bold text-base sm:text-lg text-paper hover:text-paper/80 transition-colors truncate pl-2"
                >
                  {profile.email}
                </a>
                <button
                  onClick={handleCopyEmail}
                  type="button"
                  className="bg-paper text-ink font-semibold text-xs sm:text-sm uppercase tracking-wider px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl hover:bg-paper/90 transition-all flex items-center gap-2 shrink-0 cursor-pointer"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                  {copied ? "Copied!" : "Copy Email"}
                </button>
              </div>

              {/* Phone & Location Pill */}
              <div className="bg-[#18181b] border border-paper/10 rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 text-sm sm:text-base">
                <div className="flex items-center gap-2">
                  <span className="text-paper/40 font-mono text-xs uppercase tracking-wider">
                    PHONE:
                  </span>
                  <a
                    href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`}
                    className="font-bold text-amber-400 hover:text-amber-300 transition-colors"
                  >
                    {profile.phone}
                  </a>
                </div>
                <span className="text-paper/40 text-xs font-mono uppercase tracking-widest uppercase">
                  {profile.location}
                </span>
              </div>
            </div>
          </div>

          {/* Networks & Archives Section */}
          <div>
            <p className="text-paper/40 text-xs font-mono uppercase tracking-widest mb-3">
              Networks & Archives
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Work Portfolio GitHub */}
              <a
                href="https://github.com/nighatfarooq-git"
                target="_blank"
                rel="noreferrer"
                className="bg-[#18181b] border border-paper/10 rounded-2xl p-4 sm:p-5 flex items-center justify-between hover:border-paper/30 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <Github className="w-5 h-5" />
                  <span className="font-bold text-sm tracking-wide uppercase">
                    Work GitHub
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-paper/40 group-hover:text-paper group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/nighat-farooq"
                target="_blank"
                rel="noreferrer"
                className="bg-[#18181b] border border-paper/10 rounded-2xl p-4 sm:p-5 flex items-center justify-between hover:border-paper/30 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <Linkedin className="w-5 h-5" />
                  <span className="font-bold text-sm tracking-wide uppercase">
                    LinkedIn
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-paper/40 group-hover:text-paper group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
