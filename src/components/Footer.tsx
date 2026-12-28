
import { ArrowUp } from "lucide-react";
import { FaGithub } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "instant" : "smooth",
    });
  };

  return (
    <footer
      id="contact"
      className="border-t border-border bg-surface"
    >
      <div className="
        max-w-7xl mx-auto px-6 py-12
      ">
        <div className="
          flex flex-col md:flex-row
          justify-between items-start gap-8
        ">
          <div>
            <h2 className="
              font-heading text-2xl font-bold
            ">
              Enuri Sithmini
              <span className="text-primary">.</span>
            </h2>

            <p className="text-muted text-sm mt-3">
              Software Engineering · AI · Creativity
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/enurisithmini"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="
                text-muted hover:text-primary
                transition-colors
              "
            >
              <FaGithub size={22} />
            </a>
          </div>
        </div>

        <div className="
          mt-10 pt-6 border-t border-border
          flex flex-wrap justify-between
          items-center gap-4
        ">
          <p className="text-sm text-muted">
            © {currentYear} Enuri Sithmini.
            Designed & developed by me.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="
              flex items-center gap-2
              text-sm text-muted
              hover:text-primary cursor-pointer
            "
          >
            Back to top
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
