
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";

import Card from "../components/ui/Card";
import SectionHeading from "../components/ui/SectionHeading";

import { about } from "../data/about";
import {
  fadeUp,
  staggerContainer,
} from "../utils/animations";

export default function AboutSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-label="About me"
      className="
        relative max-w-7xl mx-auto
        px-6 lg:px-10 py-20 lg:py-28
      "
    >
      <SectionHeading
        label="01 / About me"
        title="Beyond the code."
        description="
          A curious mind with a passion for
          technology, problem-solving and creativity.
        "
      />

      <motion.div
        variants={staggerContainer}
        initial={reduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="
          grid grid-cols-1 lg:grid-cols-5
          gap-6 items-stretch
        "
      >
        {/* Personal introduction */}

        <motion.div
          variants={fadeUp}
          className="lg:col-span-3"
        >
          <Card className="h-full p-6 sm:p-8">
            <div
              className="
                font-mono text-xs uppercase
                tracking-widest text-primary mb-5
              "
            >
              A little about myself
            </div>

            <h3
              className="
                font-heading text-2xl sm:text-3xl
                font-bold mb-6
              "
            >
              {about.heading}
              <span aria-hidden="true"> 👋</span>
            </h3>

            <div className="space-y-4">
              {about.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="
                    text-muted leading-relaxed
                    text-base
                  "
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <Link
              to="/about"
              className="
                inline-flex items-center gap-2
                mt-8 text-primary font-medium
                hover:underline underline-offset-4
              "
            >
              More about me

              <ArrowUpRight
                size={18}
                aria-hidden="true"
              />
            </Link>
          </Card>
        </motion.div>

        {/* Personal highlight cards */}

        <motion.div
          variants={staggerContainer}
          className="
            lg:col-span-2
            grid grid-cols-1 sm:grid-cols-2
            gap-4
          "
        >
          {about.highlights.map((item) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.label}
                variants={fadeUp}
              >
                <Card
                  hoverable
                  className="h-full p-5"
                >
                  <div
                    className="
                      flex items-center justify-center
                      h-11 w-11 rounded-xl
                      bg-primary/10
                      text-primary mb-5
                    "
                  >
                    <Icon
                      size={22}
                      aria-hidden="true"
                    />
                  </div>

                  <p
                    className="
                      text-xs font-mono
                      uppercase tracking-wide
                      text-muted
                    "
                  >
                    {item.label}
                  </p>

                  <h3
                    className="
                      font-heading font-semibold
                      text-base mt-2
                    "
                  >
                    {item.value}
                  </h3>

                  <p
                    className="
                      text-sm text-muted
                      leading-relaxed mt-2
                    "
                  >
                    {item.description}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}
