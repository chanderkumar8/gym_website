
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

const benefits = [
  "Modern Training Equipment",
  "Professional Fitness Coaching",
  "Flexible Workout Programs",
  "Motivating Gym Environment",
];

export default function About() {
  return (
    <section
      id="about"
      className="bg-brand-black px-5 py-24 md:px-8 lg:px-12"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        {/* About Image */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <img
            src="/images/gym-about.jpg"
            alt="Modern gym training facilities"
            loading="lazy"
            className="h-[480px] w-full object-cover"
          />

          <div className="absolute -bottom-5 right-4 bg-brand-orange px-7 py-5 text-black md:right-[-20px]">
            <p className="font-heading text-3xl font-bold">
              TRAIN HARD
            </p>
            <p className="text-xs font-bold uppercase tracking-widest">
              Become Stronger Every Day
            </p>
          </div>
        </motion.div>

        {/* About Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-brand-orange">
            Discover Titan Fitness
          </p>

          <h2 className="font-heading text-5xl font-bold uppercase leading-tight text-white md:text-6xl">
            MORE THAN
            <br />
            <span className="text-brand-orange">JUST A GYM.</span>
          </h2>

          <p className="mt-6 leading-8 text-gray-400">
            At Titan Fitness, we believe that strength goes
            beyond lifting weights. Our mission is to
            create an environment where every member
            can challenge their limits and achieve their
            fitness goals.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-center gap-3">
                <CheckCircle2
                  size={21}
                  className="shrink-0 text-brand-orange"
                />
                <span className="text-sm text-gray-200">
                  {benefit}
                </span>
              </div>
            ))}
          </div>

          <a
            href="#programs"
            className="mt-10 inline-flex items-center gap-3 bg-brand-orange px-8 py-4 text-sm font-bold uppercase text-black transition-colors hover:bg-orange-400"
          >
            Explore Programs
            <ArrowUpRight size={20} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
