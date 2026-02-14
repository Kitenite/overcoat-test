export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 pt-32 pb-16">
      <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
        About Overcoat
      </h1>
      <p className="mt-6 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
        Overcoat is a modern web application template built with the latest web
        technologies. It provides a solid foundation for building fast,
        accessible, and beautiful web experiences.
      </p>

      <h2 className="mt-12 text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
        Our Mission
      </h2>
      <p className="mt-4 text-base leading-7 text-zinc-600 dark:text-zinc-400">
        We believe that great software starts with great foundations. Overcoat
        provides developers with a clean, well-structured starting point that
        follows best practices and modern design patterns.
      </p>

      <h2 className="mt-12 text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
        Tech Stack
      </h2>
      <ul className="mt-4 space-y-3 text-base text-zinc-600 dark:text-zinc-400">
        <li className="flex items-center gap-3">
          <span className="inline-block h-2 w-2 rounded-full bg-blue-500" />
          Next.js 16 with App Router
        </li>
        <li className="flex items-center gap-3">
          <span className="inline-block h-2 w-2 rounded-full bg-cyan-500" />
          React 19 with Server Components
        </li>
        <li className="flex items-center gap-3">
          <span className="inline-block h-2 w-2 rounded-full bg-purple-500" />
          Tailwind CSS 4 for styling
        </li>
        <li className="flex items-center gap-3">
          <span className="inline-block h-2 w-2 rounded-full bg-green-500" />
          TypeScript for type safety
        </li>
      </ul>
    </div>
  );
}
