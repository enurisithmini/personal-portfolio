import SectionHeading from "../components/ui/SectionHeading";

export default function About() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <SectionHeading
        label="About me"
        title="Beyond the code."
        description="My background, interests and journey."
      />

      <p className="text-muted">
        This page is under development.
      </p>
    </section>
  );
}