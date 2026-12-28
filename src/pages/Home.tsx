
import { ArrowRight, Code2, BrainCircuit, Palette }
  from "lucide-react";

import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import SectionHeading from "../components/ui/SectionHeading";

export default function Home() {
  const interests = [
    {
      icon: Code2,
      title: "Software Engineering",
      description: "Building reliable software solutions.",
    },
    {
      icon: BrainCircuit,
      title: "Artificial Intelligence",
      description: "Exploring intelligent applications.",
    },
    {
      icon: Palette,
      title: "Creative Technology",
      description: "Designing meaningful digital experiences.",
    },
  ];

  return (
    <section className="
      max-w-7xl mx-auto px-6 py-20
    ">
      <SectionHeading
        label="Hello, I'm"
        title="Enuri Sithmini."
        description="
          Computer Science undergraduate passionate
          about engineering, intelligence and creativity.
        "
      />

      <div className="flex flex-wrap gap-4 mb-16">
        <Button
          onClick={() =>
            document.getElementById("interests")
              ?.scrollIntoView()
          }
        >
          Explore my interests
          <ArrowRight size={18} />
        </Button>

        <Button
          variant="outline"
          onClick={() =>
            document.getElementById("contact")
              ?.scrollIntoView()
          }
        >
          Contact me
        </Button>
      </div>

      <div
        id="interests"
        className="
          grid grid-cols-1 md:grid-cols-3 gap-6
          scroll-mt-28
        "
      >
        {interests.map((interest) => {
          const Icon = interest.icon;

          return (
            <Card key={interest.title} hoverable>
              <Icon
                size={30}
                className="text-primary mb-5"
              />

              <h3 className="
                font-heading text-xl font-semibold
              ">
                {interest.title}
              </h3>

              <p className="text-muted mt-3">
                {interest.description}
              </p>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
