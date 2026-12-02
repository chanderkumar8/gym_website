
import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

interface ContactForm {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export default function Contact() {
  const [form, setForm] = useState<ContactForm>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [error, setError] = useState("");

  // Replace with your actual WhatsApp number.
  // Example: +60 12-345 6789 becomes 60123456789.
  const whatsappNumber = "60123456789";

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const name = form.name.trim();
    const email = form.email.trim();
    const phone = form.phone.trim();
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
      setError("Please enter a message of at least 10 characters.");
      return;
    }

    if (!/^\d{8,15}$/.test(whatsappNumber)) {
      setError("Please configure a valid WhatsApp number.");
      return;
    }

    const whatsappMessage = [
      "Hello Titan Fitness! I have a new enquiry.",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || "Not provided"}`,
      "",
      "Message:",
      message,
    ].join("\n");

    const whatsappUrl =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        whatsappMessage
      )}`;

    window.location.assign(whatsappUrl);
  };

  return (
    <section
      id="contact"
      className="min-h-screen bg-brand-black py-24 px-6 md:px-10"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-brand-orange uppercase tracking-[0.3em] text-sm font-semibold mb-4">
            Contact Us
          </p>

          <h1 className="text-4xl md:text-6xl font-bold text-white">
            GET IN <span className="text-brand-orange">TOUCH</span>
          </h1>

          <p className="text-gray-400 max-w-2xl mx-auto mt-5 leading-7">
            Have questions about our memberships, training programs
            or fitness services? Send us a message.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Contact Details */}
          <div>
            <h2 className="text-3xl font-bold text-white mb-6">
              LET'S START YOUR FITNESS JOURNEY
            </h2>

            <p className="text-gray-400 leading-7 mb-10">
              Our team is ready to help you choose the right
              membership and reach your fitness goals.
            </p>

            <div className="space-y-7">

              <div className="flex items-center gap-5">
                <div className="bg-brand-orange/10 p-4 rounded-xl">
                  <MapPin className="text-brand-orange" size={24} />
                </div>
                <div>
                  <h3 className="text-white font-semibold">
                    Our Location
                  </h3>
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
                  <h3 className="text-white font-semibold">
                    Phone Number
                  </h3>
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
                  <h3 className="text-white font-semibold">
                    Email Address
                  </h3>
                  <p className="text-gray-400 text-sm mt-1">
                    hello@titanfitness.example
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-brand-card border border-white/10 rounded-2xl p-6 md:p-10">

            <h2 className="text-2xl font-bold text-white mb-2">
              Send Us a Message
            </h2>

            <p className="text-gray-400 text-sm mb-8">
              Fill out the form and continue your enquiry through WhatsApp.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">

              <div>
                <label
                  htmlFor="name"
                  className="block text-sm text-gray-300 mb-2"
                >
                  Full Name *
                </label>

                <input
                  id="name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={80}
                  autoComplete="name"
                  value={form.name}
                  onChange={(event) =>
                    setForm({ ...form, name: event.target.value })
                  }
                  placeholder="Enter your full name"
                  className="w-full bg-brand-black border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-brand-orange"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm text-gray-300 mb-2"
                >
                  Email Address *
                </label>

                <input
                  id="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={(event) =>
                    setForm({ ...form, email: event.target.value })
                  }
                  placeholder="Enter your email"
                  className="w-full bg-brand-black border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-brand-orange"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm text-gray-300 mb-2"
                >
                  Phone Number
                </label>

                <input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(event) =>
                    setForm({ ...form, phone: event.target.value })
                  }
                  placeholder="Enter your phone number"
                  className="w-full bg-brand-black border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-brand-orange"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm text-gray-300 mb-2"
                >
                  Your Message *
                </label>

                <textarea
                  id="message"
                  required
                  minLength={10}
                  maxLength={1000}
                  rows={5}
                  value={form.message}
                  onChange={(event) =>
                    setForm({ ...form, message: event.target.value })
                  }
                  placeholder="How can we help you?"
                  className="w-full bg-brand-black border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-brand-orange resize-none"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg p-3 text-sm"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full bg-brand-orange hover:bg-orange-600 text-white font-bold py-4 rounded-lg flex items-center justify-center gap-2 transition-all"
              >
                Send via WhatsApp
                <ArrowUpRight size={20} />
              </button>

              <p className="text-gray-500 text-xs text-center">
                Your message will be prepared in WhatsApp.
                You must press Send there to deliver it.
              </p>

            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
