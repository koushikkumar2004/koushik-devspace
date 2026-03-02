"use client";
import { FaEnvelope, FaPhone } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 px-6 bg-linear-to-b from-slate-900 to-slate-950 flex justify-center"
    >
      <div className="bg-slate-800/60 backdrop-blur-lg border border-slate-700 rounded-2xl p-10 max-w-2xl w-full text-center shadow-xl">

        <h2 className="text-4xl font-bold mb-6 text-white">
          Connect With Me
        </h2>

        <p className="text-gray-400 mb-10">
          I’m open to internships, freelance projects, and exciting AI-driven opportunities.
        </p>

        <div className="space-y-6">

          {/* Email */}
          <a
            href="mailto:koushikk.hanu@gmail.com"
            className="flex items-center justify-center gap-3 bg-blue-600 px-6 py-3 rounded-xl hover:bg-blue-700 transition text-white text-lg font-medium"
          >
            <FaEnvelope />
            koushikk.hanu@gmail.com
          </a>

          {/* Phone */}
          <a
            href="tel:+916366164540"
            className="flex items-center justify-center gap-3 bg-green-600 px-6 py-3 rounded-xl hover:bg-green-700 transition text-white text-lg font-medium"
          >
            <FaPhone />
            +91 6366164540
          </a>

        </div>

      </div>
    </section>
  );
}