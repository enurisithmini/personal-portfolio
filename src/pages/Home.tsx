
import Hero from "../sections/Hero";
import SectionHeading from "../components/ui/SectionHeading";

export default function Home() {
  return (
    <>
      <Hero />

      {/* Temporary About section */}

      <section
        id="about"
        className="
          max-w-7xl mx-auto
          px-6 lg:px-10 py-24
        "
      >
        <SectionHeading
          label="01 / About me"
          title="Beyond the code."
          description="
            Exploring the intersection of
            engineering, intelligence and creativity.
          "
        />

        <p className="text-muted">
          More about my background, interests
          and journey coming soon.
        </p>
      </section>
    </>
  );
}
