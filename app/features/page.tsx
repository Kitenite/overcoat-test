import FeatureCard from "../components/FeatureCard";

const features = [
  {
    title: "Lightning Fast",
    description:
      "Built on Next.js with automatic code splitting, optimized bundling, and edge-ready deployment for the best possible performance.",
    icon: "⚡",
  },
  {
    title: "Type Safe",
    description:
      "Full TypeScript support throughout the entire stack, catching bugs at compile time and providing excellent developer experience.",
    icon: "🛡️",
  },
  {
    title: "Beautiful Design",
    description:
      "Tailwind CSS provides utility-first styling with a carefully crafted design system that looks great out of the box.",
    icon: "🎨",
  },
  {
    title: "Server Components",
    description:
      "React Server Components reduce client-side JavaScript, improve initial load times, and simplify data fetching patterns.",
    icon: "🖥️",
  },
  {
    title: "Dark Mode",
    description:
      "Built-in dark mode support that respects user preferences and can be toggled manually for a comfortable viewing experience.",
    icon: "🌙",
  },
  {
    title: "Responsive",
    description:
      "Fully responsive layouts that work beautifully on mobile, tablet, and desktop devices without any additional configuration.",
    icon: "📱",
  },
];

export default function FeaturesPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 pt-32 pb-16">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
          Features
        </h1>
        <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
          Everything you need to build modern web applications.
        </p>
      </div>

      <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <FeatureCard key={feature.title} {...feature} />
        ))}
      </div>
    </div>
  );
}
