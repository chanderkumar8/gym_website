
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

const programs = [
  {
    title: "Strength Training",
    number: "01",
    image: "/images/strength.jpg",
    description: "Build power, muscle, and confidence.",
  },
  {
    title: "Personal Training",
    number: "02",
    image: "/images/personal.jpg",
    description: "Get guidance tailored to your goals.",
  },
  {
    title: "Cardio Fitness",
    number: "03",
    image: "/images/cardio.jpg",
    description: "Improve endurance and performance.",
  },
  {
    title: "Functional Fitness",
    number: "04",
    image: "/images/functional.jpg",
    description: "Move better and train for real life.",
  },
];

export default function Programs() {
  return (
    <section
      id="programs"
      className="bg-brand-card px-5 py-24 md:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-brand-orange">
            Our Training Programs
          </p>

          <h2 className="font-heading text-5xl font-bold uppercase text-white md:text-6xl">
            PUSH YOUR <span className="text-brand-orange">LIMITS.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-gray-400">
            Discover training programs designed to help
            you achieve your personal fitness goals.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {programs.map((program, index) => (
            <motion.article
              key={program.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              className="group overflow-hidden bg-brand-black"
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={program.image}
                  alt={program.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent" />

                <span className="absolute left-5 top-5 font-heading text-3xl font-bold text-brand-orange">
                  {program.number}
                </span>
              </div>

              <div className="p-6">
                <h3 className="font-heading text-2xl font-bold uppercase text-white">
                  {program.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-400">
                  {program.description}
                </p>

                <a
                  href="#contact"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-bold uppercase text-brand-orange transition-all group-hover:gap-3"
                >
                  Learn More
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
