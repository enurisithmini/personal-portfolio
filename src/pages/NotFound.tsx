import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="
      min-h-[60vh] flex flex-col
      items-center justify-center
      text-center px-6
    ">
      <h1 className="
        font-heading text-8xl font-bold text-primary
      ">
        404
      </h1>

      <h2 className="text-2xl font-semibold mt-4">
        Page not found
      </h2>

      <p className="text-muted mt-3">
        The page you are looking for does not exist.
      </p>

      <Link
        to="/"
        className="
          mt-8 rounded-xl bg-violet-700
          px-6 py-3 text-white
          hover:bg-violet-800
        "
      >
        Back to home
      </Link>
    </section>
  );
}