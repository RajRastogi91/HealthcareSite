import React, { useState } from "react";
import { MapPin, Clock, Phone, Mail } from "lucide-react";


const InfoItem = ({ icon: Icon, title, children }) => (
  <div className="flex gap-4">
    <div className="shrink-0 mt-1">
      <div className="h-10 w-10 rounded-full bg-teal-500/10 flex items-center justify-center">
        <Icon className="h-5 w-5 text-blue-600" />
      </div>
    </div>
    <div>
      <h3 className="text-base font-semibold text-gray-900">{title}</h3>
      <div className="mt-1 text-sm leading-6 text-gray-600">{children}</div>
    </div>
  </div>
);

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  }

  return (
    <section className="relative w-full">
      {/* Top gradient header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-300">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
          <div className="text-center text-white">
            <h1 className="text-3xl font-extrabold tracking-wider sm:text-4xl md:text-5xl uppercase">
              Contact
            </h1>
            <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-white/80" />
          </div>
        </div>
      </div>

      {/* Content card that visually overlaps the header */}
      <div className="mx-auto -mt-8 w-full max-w-6xl px-4 pb-12 sm:-mt-12 sm:pb-16">
        <div className="rounded-2xl bg-white p-6 shadow-xl sm:p-8 md:p-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
            {/* Left: Info blocks */}
            <div className="flex flex-col gap-8">
              <InfoItem icon={MapPin} title="Location">
                We are located in lorem ipsum dolor sit amet, consectetur
                adipiscing elit, sed do eiusmod tempor incididunt ut labore et
                dolore magna aliqua.
              </InfoItem>

              <InfoItem icon={Clock} title="Opening hours">
                <p>
                  <span className="font-medium text-gray-800">Weekdays:</span> 8:00 – 20:00
                </p>
                <p>
                  <span className="font-medium text-gray-800">Saturday:</span> 9:30 – 17:30
                </p>
                <p>
                  <span className="font-medium text-gray-800">Sunday:</span> 9:30 – 15:00
                </p>
              </InfoItem>

              <InfoItem icon={Phone} title="Contact">
                <p>
                  <span className="font-medium text-gray-800">Address:</span> 123 Fifth Avenue, New York, NY 10160, USA
                </p>
                <p>
                  <span className="font-medium text-gray-800">Phone:</span>{" "}
                  <a href="tel:+191062685255" className="underline-offset-2 hover:underline">
                    1-910-626-85255
                  </a>
                </p>
                <p>
                  <span className="font-medium text-gray-800">Email:</span>{" "}
                  <a href="mailto:contact@clinic.com" className="underline-offset-2 hover:underline">
                    contact@clinic.com
                  </a>
                </p>
              </InfoItem>
            </div>

            {/* Right: Contact form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label htmlFor="name" className="mb-1 block text-sm font-medium text-gray-800">
                  Your Name (Required)
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-1 block text-sm font-medium text-gray-800">
                  Your Email (Required)
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-1 block text-sm font-medium text-gray-800">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={7}
                  value={form.message}
                  onChange={handleChange}
                  className="w-full resize-y rounded-lg border border-gray-300 px-4 py-3 text-gray-900 shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                  placeholder="Write your message here..."
                />
              </div>

              <div className="mt-2 flex items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-teal-500/30"
                >
                  SEND MESSAGE
                </button>
                {sent && (
                  <span className="text-sm text-blue-700" role="status">
                    Message sent (demo)
                  </span>
                )}
              </div>

              {/* Optional contact email shortcut on small screens */}
              <div className="mt-1 flex items-center gap-2 text-sm text-gray-600">
                <Mail className="h-4 w-4" />
                <a href="mailto:contact@clinic.com" className="underline-offset-2 hover:underline">
                  Or email us directly
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
