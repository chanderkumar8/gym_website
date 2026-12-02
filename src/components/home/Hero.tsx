
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
} from "lucide-react";
import { motion } from "motion/react";

const heroFeatures = [
  "Expert Coaching",
  "Premium Equipment",
  "Fitness Community",
];

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-190 items-center overflow-hidden bg-brand-black lg:min-h-screen"
    >
      {/* Background Gym Image */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat lg:bg-position-[center_40%]"
        style={{
          backgroundImage: "url('/images/gym-hero.png')",
        }}
      />

      {/* Cinematic Left Gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-r from-black/95 via-black/65 to-transparent"
      />

      {/* Bottom Gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-brand-black/70 via-transparent to-black/20"
      />

      {/* Orange Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-brand-orange/10 blur-3xl"
      />

      {/* Main Hero Content */}
      <div className="mx-auto w-full max-w-7xl px-5 pb-16 pt-28 md:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            ease: "easeOut",
          }}
          className="max-w-4xl"
        >
          {/* Small Heading */}
          <div className="mb-5 flex items-center gap-3">
            <span className="h-0.5 w-10 bg-brand-orange" />

            <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-orange sm:text-sm">
              Welcome to Titan Fitness
            </p>
          </div>

          {/* Main Heading */}
          <h1
            id="hero-title"
            className="font-heading text-[clamp(3rem,5.5vw,5.8rem)] font-bold uppercase leading-[1.02] tracking-tight text-white"
          >
            BUILT FOR
            <br />
            <span className="text-brand-orange">
              STRENGTH.
            </span>
            <br />
            MADE FOR
            <br />
            CHAMPIONS.
          </h1>

          {/* Hero Description */}
          <p className="mt-6 max-w-xl text-base leading-8 text-gray-300 md:text-lg">
            Transform your limits into achievements.
            Train with purpose, push beyond ordinary,
            and become the strongest version of yourself.
          </p>

          {/* Action Buttons */}
          <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
            {/* Primary Button */}
            <motion.a
              href="#membership"
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex min-h-14 items-center justify-center gap-3 bg-brand-orange px-8 py-4 text-sm font-extrabold uppercase tracking-wider text-black transition-colors duration-300 hover:bg-orange-400"
            >
              Start Your Journey
              <ArrowUpRight size={20} />
            </motion.a>

            {/* Secondary Button */}
            <motion.a
              href="#programs"
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex min-h-14 items-center justify-center gap-3 border border-white/50 bg-black/20 px-8 py-4 text-sm font-bold uppercase tracking-wider text-white backdrop-blur-sm transition-colors duration-300 hover:border-brand-orange hover:text-brand-orange"
            >
              Explore Programs
              <ArrowRight size={20} />
            </motion.a>
          </div>

          {/* Gym Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.35,
            }}
            className="mt-9 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/20 pt-6"
          >
            {heroFeatures.map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-2"
              >
                <span className="h-2 w-2 bg-brand-orange" />

                <span className="text-xs font-semibold uppercase tracking-wider text-gray-200">
                  {feature}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs uppercase tracking-widest text-gray-300 transition-colors hover:text-brand-orange md:flex"
      >
        Scroll to Explore
        <ChevronDown
          className="animate-bounce"
          size={18}
        />
      </a>
    </section>
  );
}
