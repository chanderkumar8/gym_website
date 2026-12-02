
import { useState } from "react";
import {
  ArrowRight,
  Check,
  Crown,
  Dumbbell,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

type BillingPeriod = "monthly" | "yearly";

const plans = [
  {
    name: "Starter",
    subtitle: "Perfect for beginners",
    monthlyPrice: 99,
    yearlyPrice: 990,
    icon: Dumbbell,
    features: [
      "Full gym access",
      "Access to cardio equipment",
      "Locker room access",
      "Basic fitness assessment",
      "Community support",
    ],
    popular: false,
  },
  {
    name: "Professional",
    subtitle: "For serious fitness goals",
    monthlyPrice: 149,
    yearlyPrice: 1490,
    icon: Zap,
    features: [
      "Everything in Starter",
      "Unlimited gym access",
      "Group fitness classes",
      "Monthly fitness assessment",
      "Personal workout guidance",
      "Priority equipment access",
    ],
    popular: true,
  },
  {
    name: "Elite",
    subtitle: "The ultimate experience",
    monthlyPrice: 199,
    yearlyPrice: 1990,
    icon: Crown,
    features: [
      "Everything in Professional",
      "Personal training sessions",
      "Nutrition consultation",
      "Exclusive member benefits",
      "Advanced fitness assessment",
      "Priority trainer booking",
    ],
    popular: false,
  },
];

export default function Membership() {
  const [billing, setBilling] =
    useState<BillingPeriod>("monthly");

  return (
    <section
      id="membership"
      className="relative overflow-hidden bg-brand-black px-5 py-24 md:px-8 lg:px-12"
    >
      {/* Background Decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-brand-orange/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-brand-orange">
            Membership Plans
          </p>

          <h2 className="font-heading text-4xl font-bold uppercase leading-tight text-white sm:text-5xl md:text-6xl">
            INVEST IN YOUR
            <br />
            <span className="text-brand-orange">
              STRONGER SELF.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 md:text-base">
            Choose a membership that matches your
            fitness goals. Start your journey today
            and unlock your full potential.
          </p>
        </motion.div>

        {/* Billing Toggle */}
        <div className="mt-10 flex items-center justify-center gap-4">
          <span
            className={`text-sm font-semibold ${
              billing === "monthly"
                ? "text-white"
                : "text-gray-500"
            }`}
          >
            Monthly
          </span>

          <button
            type="button"
            aria-label="Toggle yearly billing"
            aria-pressed={billing === "yearly"}
            onClick={() =>
              setBilling(
                billing === "monthly"
                  ? "yearly"
                  : "monthly"
              )
            }
            className={`relative h-7 w-14 rounded-full transition-colors duration-300 ${
              billing === "yearly"
                ? "bg-brand-orange"
                : "bg-gray-700"
            }`}
          >
            <span
              className={`absolute top-1 h-5 w-5 rounded-full bg-white transition-transform duration-300 ${
                billing === "yearly"
                  ? "translate-x-8"
                  : "translate-x-1"
              }`}
            />
          </button>

          <span
            className={`text-sm font-semibold ${
              billing === "yearly"
                ? "text-white"
                : "text-gray-500"
            }`}
          >
            Yearly
          </span>

          <span className="rounded-sm bg-brand-orange/15 px-3 py-1 text-xs font-bold text-brand-orange">
            SAVE 2 MONTHS
          </span>
        </div>

        {/* Membership Cards */}
        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan, index) => {
            const Icon = plan.icon;

            const price =
              billing === "monthly"
                ? plan.monthlyPrice
                : plan.yearlyPrice;

            return (
              <motion.article
                key={plan.name}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
                whileHover={{ y: -8 }}
                className={`relative flex flex-col border p-7 transition-colors duration-300 ${
                  plan.popular
                    ? "border-brand-orange bg-brand-card shadow-[0_0_35px_rgba(255,106,0,0.12)]"
                    : "border-white/10 bg-brand-card hover:border-white/30"
                }`}
              >
                {/* Popular Label */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap bg-brand-orange px-5 py-2 text-xs font-extrabold uppercase tracking-widest text-black">
                    Most Popular
                  </div>
                )}

                {/* Plan Icon */}
                <div className="mb-6 flex h-12 w-12 items-center justify-center bg-brand-orange/10 text-brand-orange">
                  <Icon size={25} />
                </div>

                {/* Plan Information */}
                <h3 className="font-heading text-3xl font-bold uppercase text-white">
                  {plan.name}
                </h3>

                <p className="mt-2 text-sm text-gray-400">
                  {plan.subtitle}
                </p>

                {/* Price */}
                <div className="mt-8 flex items-baseline gap-2">
                  <span className="text-lg font-semibold text-brand-orange">
                    RM
                  </span>

                  <span className="font-heading text-5xl font-bold text-white">
                    {price}
                  </span>

                  <span className="text-sm text-gray-400">
                    / {billing === "monthly" ? "month" : "year"}
                  </span>
                </div>

                <p className="mt-2 text-xs text-gray-500">
                  {billing === "yearly"
                    ? "Billed annually"
                    : "Billed monthly"}
                </p>

                {/* Divider */}
                <div className="my-8 h-px bg-white/10" />

                {/* Features */}
                <ul className="flex-1 space-y-4">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3"
                    >
                      <Check
                        size={19}
                        className="mt-0.5 shrink-0 text-brand-orange"
                      />

                      <span className="text-sm text-gray-300">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Join Button */}
                <a
                  href="#contact"
                  className={`mt-10 flex min-h-14 items-center justify-center gap-3 px-6 py-4 text-sm font-extrabold uppercase tracking-wider transition-all duration-300 ${
                    plan.popular
                      ? "bg-brand-orange text-black hover:bg-orange-400"
                      : "border border-white/20 text-white hover:border-brand-orange hover:text-brand-orange"
                  }`}
                >
                  Choose {plan.name}
                  <ArrowRight size={19} />
                </a>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Note */}
        <p className="mt-10 text-center text-xs leading-6 text-gray-500">
          Sample demonstration pricing. Membership
          terms and conditions apply.
        </p>
      </div>
    </section>
  );
}
