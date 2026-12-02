
import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";

interface ContactForm {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export default function Contact() {
  const [form, setForm] = useState<ContactForm>({
    name: "",
    email: "",
    phone: "",
    subject: "Membership Enquiry",
    message: "",
  });

  const [error, setError] = useState("");

  // IMPORTANT: Replace with the real WhatsApp number.
  // Example: Malaysia +60 12-345 6789 becomes 60123456789.
  const whatsappNumber = "60123456789";

  const updateField = (
    field: keyof ContactForm,
    value: string
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    setError("");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name || !email || !message) {
      setError("Please complete all required fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (message.length < 10) {
      setError("Your message must contain at least 10 characters.");
      return;
    }

    if (!/^\d{8,15}$/.test(whatsappNumber)) {
      setError(
        "Please configure a valid WhatsApp number in Contact.tsx."
      );
      return;
    }

    const whatsappMessage = [
      "Hello Titan Fitness! I would like to make an enquiry.",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${form.phone.trim() || "Not provided"}`,
      `Enquiry Type: ${form.subject}`,
      "",
      "Message:",
      message,
    ].join("\n");

    const whatsappUrl =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        whatsappMessage
      )}`;

    // Open WhatsApp in the current tab to avoid popup blockers.
    window.location.assign(whatsappUrl);
  };

  return (
    <section
      id="contact"
      className="bg-brand-black py-20 md:py-24 px-5 md:px-10"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-14">
          <p className="text-brand-orange uppercase tracking-[0.3em] text-sm font-semibold mb-4">
            Get In Touch
          </p>

          <h2 className="text-4xl md:text-6xl font-bold text-white">
            LET'S TALK <span className="text-brand-orange">FITNESS.</span>
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl mx-auto leading-7">
            Have questions about memberships, training programs or
            personal coaching? Our team is ready to help you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-5">
              START YOUR FITNESS JOURNEY TODAY
            </h3>

            <p className="text-gray-400 leading-7 mb-10">
              Contact Titan Fitness to learn more about our
              membership options and find the right fitness plan
              for your goals.
            </p>

            <div className="space-y-7">

              <div className="flex items-center gap-5">
                <div className="bg-brand-orange/10 p-4 rounded-xl">
                  <MapPin className="text-brand-orange" size={24} />
                </div>
                <div>
                  <h4 className="text-white font-semibold">
                    Our Location
                  </h4>
                  <p className="text-gray-400 text-sm mt-1">
                    Your Gym Address, Malaysia
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <div className="bg-brand-orange/10 p-4 rounded-xl">
                  <Phone className="text-brand-orange" size={24} />
                </div>
                <div>
                  <h4 className="text-white font-semibold">
                    Phone Number
                  </h4>
                  <p className="text-gray-400 text-sm mt-1">
                    +60 12-345 6789
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <div className="bg-brand-orange/10 p-4 rounded-xl">
                  <Mail className="text-brand-orange" size={24} />
                </div>
                <div>
                  <h4 className="text-white font-semibold">
                    Email Address
                  </h4>
                  <p className="text-gray-400 text-sm mt-1">
                    hello@titanfitness.example
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <div className="bg-brand-orange/10 p-4 rounded-xl">
                  <MessageCircle
                    className="text-brand-orange"
                    size={24}
                  />
                </div>
                <div>
                  <h4 className="text-white font-semibold">
                    WhatsApp Support
                  </h4>
                  <p className="text-gray-400 text-sm mt-1">
                    Chat with our team directly.
                  </p>
                </div>
              </div>

            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-brand-card border border-white/10 rounded-2xl p-6 md:p-9"
          >
            <h3 className="text-2xl font-bold text-white mb-2">
              Send Us a Message
            </h3>

            <p className="text-gray-400 text-sm mb-8">
              Complete the form below to contact us through WhatsApp.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Name */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm text-gray-300 mb-2"
                >
                  Full Name *
                </label>

                <input
                  id="contact-name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={80}
                  autoComplete="name"
                  value={form.name}
                  onChange={(event) =>
                    updateField("name", event.target.value)
                  }
                  placeholder="Enter your full name"
                  className="w-full bg-brand-black border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-500 outline-none focus:border-brand-orange transition-colors"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm text-gray-300 mb-2"
                >
                  Email Address *
                </label>

                <input
                  id="contact-email"
                  type="email"
                  required
                  maxLength={120}
                  autoComplete="email"
                  value={form.email}
                  onChange={(event) =>
                    updateField("email", event.target.value)
                  }
                  placeholder="Enter your email address"
                  className="w-full bg-brand-black border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-500 outline-none focus:border-brand-orange transition-colors"
                />
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="contact-phone"
                  className="block text-sm text-gray-300 mb-2"
                >
                  Phone Number
                </label>

                <input
                  id="contact-phone"
                  type="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(event) =>
                    updateField("phone", event.target.value)
                  }
                  placeholder="Enter your phone number"
                  className="w-full bg-brand-black border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-500 outline-none focus:border-brand-orange transition-colors"
                />
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-sm text-gray-300 mb-2"
                >
                  Enquiry Type
                </label>

                <select
                  id="contact-subject"
                  value={form.subject}
                  onChange={(event) =>
                    updateField("subject", event.target.value)
                  }
                  className="w-full bg-brand-black border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-brand-orange transition-colors"
                >
                  <option>Membership Enquiry</option>
                  <option>Personal Training</option>
                  <option>Strength Training</option>
                  <option>Cardio Fitness</option>
                  <option>General Question</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm text-gray-300 mb-2"
                >
                  Your Message *
                </label>

                <textarea
                  id="contact-message"
                  required
                  minLength={10}
                  maxLength={1000}
                  rows={5}
                  value={form.message}
                  onChange={(event) =>
                    updateField("message", event.target.value)
                  }
                  placeholder="Write your message here..."
                  className="w-full bg-brand-black border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-500 outline-none focus:border-brand-orange transition-colors resize-none"
                />
              </div>

              {/* Error Message */}
              {error && (
                <div
                  role="alert"
                  className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg p-4 text-sm"
                >
                  {error}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                className="w-full bg-brand-orange hover:bg-orange-600 text-white font-bold py-4 px-6 rounded-lg flex items-center justify-center gap-3 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/20"
              >
                Send Enquiry via WhatsApp
                <ArrowUpRight size={20} />
              </button>

              <p className="text-xs text-gray-500 text-center">
                Your enquiry will be prepared in WhatsApp.
                You must press Send in WhatsApp to deliver it.
              </p>

            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
