
import ThemeToggle from "./components/ThemeToggle";

function App() {
  return (
    <main className="min-h-screen bg-background text-foreground">

      <header className="flex justify-between items-center p-6 max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold font-heading">
          es<span className="text-primary">.</span>
        </h2>

        <ThemeToggle />
      </header>

      <section className="min-h-[75vh] flex flex-col items-center justify-center text-center px-6">

        <p className="font-mono text-sm text-primary tracking-widest mb-5">
          HELLO, I'M
        </p>

        <h1 className="font-heading text-5xl md:text-7xl font-bold">
          Enuri Sithmini
          <span className="text-primary">.</span>
        </h1>

        <p className="text-muted text-lg mt-5">
          Software Engineering · AI · Creativity
        </p>

        <div className="mt-8 p-6 rounded-2xl bg-surface border border-border max-w-md">

          <h3 className="font-heading text-xl font-semibold">
            Design system initialized
          </h3>

          <p className="text-muted mt-3 text-sm">
            Building a clean, creative and modern
            developer portfolio.
          </p>

        </div>

      </section>

    </main>
  );
}

export default App;
