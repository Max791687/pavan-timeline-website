"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-black text-white px-6 py-20 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none" />

      {/* Back to Home Button */}
      <div className="max-w-5xl mx-auto mb-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition"
        >
          ← Back to Home
        </Link>
      </div>

      <div className="max-w-5xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl sm:text-6xl font-bold mb-6"
        >
          About Me & Pavan Timeline
        </motion.h1>

        <p className="text-xl text-gray-300 mb-12 max-w-3xl leading-relaxed">
          I am a professional Video Editor & Motion Graphics Artist with 3+ years of experience crafting high-impact visual stories, reel formats, commercial ads, and creative social media content.
        </p>

        {/* Experience & Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8 my-16">
          <div className="bg-white/5 backdrop-blur-md p-8 rounded-2xl border border-white/10">
            <h2 className="text-2xl font-semibold mb-4 text-blue-400">Software Expertise</h2>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-center gap-2">✔ Adobe Premiere Pro (Advanced Editing & Timeline)</li>
              <li className="flex items-center gap-2">✔ Adobe After Effects (Motion Graphics & Visual Effects)</li>
              <li className="flex items-center gap-2">✔ Adobe Photoshop (Thumbnails & Graphics Design)</li>
              <li className="flex items-center gap-2">✔ Sound Design & Color Grading</li>
            </ul>
          </div>

          <div className="bg-white/5 backdrop-blur-md p-8 rounded-2xl border border-white/10">
            <h2 className="text-2xl font-semibold mb-4 text-blue-400">What I Offer</h2>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-center gap-2">✦ Engaging Reel & Short-Form Content Optimization</li>
              <li className="flex items-center gap-2">✦ Cinematic Storytelling & Dynamic Pacing</li>
              <li className="flex items-center gap-2">✦ YouTube & Commercial Promotional Video Editing</li>
              <li className="flex items-center gap-2">✦ Quick Turnaround & Client-Centric Workflow</li>
            </ul>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-20">
          <Link
            href="/#contact"
            className="inline-block bg-blue-600 px-8 py-4 rounded-xl font-semibold hover:scale-105 transition"
          >
            Let's Work Together
          </Link>
        </div>
      </div>
    </main>
  );
}