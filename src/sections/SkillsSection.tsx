
import { BookOpen, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import SectionHeading from "../components/ui/SectionHeading";
import SkillCategoryCard from "../components/ui/SkillCategoryCard";

import {
  skillCategories,
  currentlyLearning,
} from "../data/skills";

import {
  fadeUp,
  staggerContainer,
} from "../utils/animations";

export default function SkillsSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      aria-label="Technical skills"
      className="
        relative border-y border-border
        bg-surface/30
      "
    >
      <div
        className="
          max-w-7xl mx-auto
          px-6 lg:px-10 py-20 lg:py-28
        "
      >
        <SectionHeading
          label="02 / My toolkit"
          title="Technologies I work with."
          description="
            The languages, frameworks and tools
            I use to bring ideas to life.
          "
        />

        {/* Technology categories */}

        <motion.div
          variants={staggerContainer}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          className="
            grid grid-cols-1
            md:grid-cols-2 xl:grid-cols-3
            gap-6
          "
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.id}
              variants={fadeUp}
            >
              <SkillCategoryCard
                category={category}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Currently learning */}

        <motion.div
          variants={fadeUp}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="
            relative overflow-hidden
            mt-10 rounded-2xl
            border border-primary/25
            bg-primary/5 p-6 sm:p-8
          "
        >
          <div
            aria-hidden="true"
            className="
              absolute -top-20 -right-20
              h-60 w-60 rounded-full
              bg-primary/10 blur-3xl
              pointer-events-none
            "
          />

          <div className="relative">
            <div className="flex items-center gap-3">
              <BookOpen
                size={24}
                className="text-primary"
                aria-hidden="true"
              />

              <h3
                className="
                  font-heading text-xl
                  font-semibold
                "
              >
                Currently exploring
              </h3>
            </div>

            <p className="text-muted mt-3">
              Continuously learning, experimenting
              and expanding my technical knowledge.
            </p>

            <div className="flex flex-wrap gap-3 mt-6">
              {currentlyLearning.map((item) => (
                <span
                  key={item}
                  className="
                    inline-flex items-center gap-2
                    rounded-full border
                    border-primary/20
                    bg-background px-4 py-2
                    text-sm text-foreground
                  "
                >
                  <Sparkles
                    size={14}
                    className="text-primary"
                    aria-hidden="true"
                  />

                  {item}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
