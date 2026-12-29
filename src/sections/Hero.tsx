
import {
  ArrowUpRight,
  Download,
  ArrowDown,
  Sparkles,
  Code2,
} from "lucide-react";

import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";

import SocialLinks from "../components/SocialLinks";
import { personal } from "../data/personal";

import {
  fadeUp,
  fadeIn,
  staggerContainer,
} from "../utils/animations";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="
        relative isolate overflow-hidden
        min-h-[calc(100svh-5rem)]
        flex items-center
      "
    >
      {/* Decorative background */}

      <div
        aria-hidden="true"
        className="
          hero-background absolute inset-0
          -z-10 pointer-events-none
        "
      />

      <div
        aria-hidden="true"
        className="
          absolute -z-10 pointer-events-none
          top-0 right-0
          h-100 w-100 max-w-full
          rounded-full bg-violet-600/10
          blur-[120px]
        "
      />

      {/* Main hero content */}

      <div
        className="
          relative w-full max-w-7xl
          mx-auto px-6 lg:px-10
          py-16 lg:py-24
        "
      >
        <div
          className="
            grid grid-cols-1 lg:grid-cols-2
            items-center gap-14 lg:gap-20
          "
        >
          {/* Left side — Introduction */}

          <motion.div
            variants={staggerContainer}
            initial={reduceMotion ? false : "hidden"}
            animate="visible"
            className="
              text-center lg:text-left
            "
          >
            <motion.div
              variants={fadeUp}
              className="
                inline-flex items-center gap-2
                rounded-full border border-primary/25
                bg-primary/5 px-4 py-2
                mb-6
              "
            >
              <Sparkles
                size={15}
                className="text-primary"
                aria-hidden="true"
              />

              <span className="text-sm text-foreground">
                Curious mind. Creative builder.
              </span>
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="
                font-mono text-sm
                tracking-[0.25em]
                uppercase text-primary mb-4
              "
            >
              Hello, I'm
            </motion.p>

            <motion.h1
              id="hero-heading"
              variants={fadeUp}
              className="
                font-heading font-bold
                text-5xl sm:text-6xl
                lg:text-7xl xl:text-8xl
                leading-[1.05]
                tracking-tight
              "
            >
              {personal.firstName}

              <span className="block gradient-text">
                {personal.lastName}.
              </span>
            </motion.h1>

            <motion.h2
              variants={fadeUp}
              className="
                mt-6 font-heading
                text-xl sm:text-2xl
                font-medium text-foreground
              "
            >
              {personal.title}
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="
                mt-3 text-sm sm:text-base
                font-medium text-primary
              "
            >
              {personal.tagline}
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="
                mt-6 max-w-lg
                text-base sm:text-lg
                leading-relaxed text-muted
                mx-auto lg:mx-0
              "
            >
              {personal.introduction}
            </motion.p>

            {/* Call-to-action links */}

            <motion.div
              variants={fadeUp}
              className="
                mt-8 flex flex-wrap
                items-center justify-center
                lg:justify-start gap-4
              "
            >
              <Link
                to="/projects"
                className="
                  inline-flex items-center
                  justify-center gap-2
                  rounded-xl px-6 py-3.5
                  bg-violet-700 text-white
                  font-medium text-sm
                  hover:bg-violet-800
                  transition-colors
                "
              >
                Explore my work

                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                />
              </Link>

              {personal.hasResume && (
                <a
                  href={personal.resumeUrl}
                  download="Enuri-Sithmini-CV.pdf"
                  className="
                    inline-flex items-center
                    justify-center gap-2
                    rounded-xl px-6 py-3.5
                    border border-primary
                    text-foreground
                    font-medium text-sm
                    hover:bg-primary/10
                    transition-colors
                  "
                >
                  Download CV

                  <Download
                    size={18}
                    aria-hidden="true"
                  />
                </a>
              )}
            </motion.div>

            {/* Social links */}

            <motion.div
              variants={fadeUp}
              className="
                mt-8 flex justify-center
                lg:justify-start
              "
            >
              <SocialLinks />
            </motion.div>
          </motion.div>

          {/* Right side — Portrait */}

          <motion.div
            variants={fadeIn}
            initial={reduceMotion ? false : "hidden"}
            animate="visible"
            className="
              relative flex
              items-center justify-center
            "
          >
            <div
              aria-hidden="true"
              className="
                portrait-glow absolute
                inset-0 scale-125
                pointer-events-none
              "
            />

            <div
              className="
                relative w-full max-w-85
                sm:max-w-95
              "
            >
              {/* Decorative frame */}

              <div
                aria-hidden="true"
                className="
                  absolute inset-0
                  rounded-[2rem]
                  border border-primary/30
                  rotate-6
                "
              />

              {/* Portrait container */}

              <div
                className="
                  relative aspect-4/5
                  rounded-[2rem]
                  overflow-hidden
                  border border-primary/40
                  bg-surface
                  shadow-2xl shadow-violet-500/10
                "
              >
                {personal.hasProfileImage ? (
                  <img
                    src={personal.profileImage}
                    alt={personal.fullName}
                    width={800}
                    height={1000}
                    fetchPriority="high"
                    className="
                      h-full w-full object-cover
                      object-center
                    "
                  />
                ) : (
                  <div
                    className="
                      h-full w-full
                      flex flex-col
                      items-center justify-center
                      bg-linear-to-br
                      from-primary/20
                      to-surface
                    "
                  >
                    <span
                      className="
                        font-heading text-8xl
                        font-bold gradient-text
                      "
                    >
                      {personal.initials}
                    </span>

                    <span className="mt-4 text-sm text-muted">
                      Personal portrait
                    </span>
                  </div>
                )}
              </div>

              {/* Decorative technical icon */}

              <div
                aria-hidden="true"
                className="
                  absolute -top-4 -right-3
                  sm:-right-5
                  flex items-center justify-center
                  h-14 w-14 rounded-2xl
                  bg-surface border border-primary/30
                  shadow-lg
                "
              >
                <Code2
                  size={26}
                  className="text-primary"
                />
              </div>

              {/* Personal information card */}

              <div
                className="
                  absolute bottom-5 left-0
                  sm:-left-6
                  rounded-2xl border border-border
                  bg-surface/95 backdrop-blur-xl
                  px-4 py-3 shadow-xl
                "
              >
                <p
                  className="
                    font-mono text-[10px]
                    uppercase tracking-widest
                    text-primary
                  "
                >
                  Currently
                </p>

                <p
                  className="
                    mt-1 text-sm
                    font-medium text-foreground
                  "
                >
                  Learning & building
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}

        <div className="mt-16 flex justify-center">
          <a
            href="#about"
            aria-label="Scroll to about me"
            className="
              flex flex-col items-center gap-2
              text-muted hover:text-primary
              transition-colors
            "
          >
            <span
              className="
                font-mono text-xs
                tracking-widest uppercase
              "
            >
              Scroll to explore
            </span>

            <ArrowDown
              size={18}
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
