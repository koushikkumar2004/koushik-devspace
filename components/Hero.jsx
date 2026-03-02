"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col md:flex-row items-center justify-center gap-10 px-6 text-center md:text-left">

      {/* Profile Image */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <Image
          src="/profile.jpg"
          alt="KOUSHIK KUMAR"
          width={250}
          height={250}
          className="rounded-full border-4 border-blue-500 shadow-lg"
        />
      </motion.div>

      {/* Text Section */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-5xl font-bold mb-6">
          Hi, I'm <span className="text-blue-500">KOUSHIK KUMAR</span>
        </h1>

        <p className="text-xl text-gray-400 mb-8 max-w-xl">
          Full Stack Developer building AI-powered web applications using 
          MERN, Next.js, Flask, and modern tools.
        </p>

        <div className="flex flex-wrap gap-4 justify-center md:justify-start">
          <a
            href="#projects"
            className="bg-blue-600 px-6 py-3 rounded-xl hover:bg-blue-700 transition"
          >
            View Projects
          </a>

          <a
            href="/resume.pdf"
            download
            className="bg-green-600 px-6 py-3 rounded-xl hover:bg-green-700 transition"
          >
            Download Resume
          </a>
        </div>
        <div className="flex gap-6 mt-6 justify-center md:justify-start text-2xl">
            <a href="https://github.com/koushikkumar2004" target="_blank">
            <FaGithub className="hover:text-blue-500 transition" />
            </a>
            
            <a href="https://www.linkedin.com/in/koushik-kumar-52ab62288/" target="_blank">
            <FaLinkedin className="hover:text-blue-500 transition" />
            </a>
        </div>
      </motion.div>
    </section>
  );
}