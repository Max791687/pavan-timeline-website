"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function ServicesPage() {
  const services = [
    {
      title: "Video Editing",
      description: "High-end cinematic video editing tailored for YouTube, shorts, long-form content, and brand promos.",
      features: ["Color Grading & Sound Design", "Dynamic Cuts & Transitions", "Pacing & Storytelling Optimization"],
    },
    {
      title: "Motion Graphics",
      description: "Eye-catching animations, lower thirds, titles, and custom graphic overlays using After Effects.",
      features: ["Custom Logo Animations", "Text VFX & kinetic typography", "2D Animated Assets"],
    },
    {
      title: "Commercial & Ad Creation",
      description: "Engaging commercial ads designed to capture viewer attention and boost conversion rates for brands.",
      features: ["Product Showcase Videos", "Social Media Ad Formats (16:9, 9:16)", "Call-To-Action Highlights"],
    },
  ];

  return (
    <main className="min-h-screen bg-black text-white px-6 py-20 relative overflow-hidden">
      <div className="absolute top-1/3 right-1/4 w-[450px] h-[450px] bg-blue-600/15 blur-[120px] rounded-full pointer-events-none" />

      {/* Back to Home */}
      <div className="max-w-6xl mx-auto mb-10">
        <Link href="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition">
          ← Back to Home
        </Link>
      </div>

      <div className="max-w-6xl mx-auto">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl sm:text-6xl font-bold mb-6"
        >
          My Services
        </motion.h1>

        <p className="text-xl text-gray-300 mb-16 max-w-2xl">
          Transforming raw footage into engaging visual stories with professional tools & motion workflows.
        </p>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="bg-white/5 backdrop-blur-md p-8 rounded-3xl border border-white/10 flex flex-col justify-between"
            >
              <div>
                <h2 className="text-2xl font-bold mb-4 text-blue-400">{service.title}</h2>
                <p className="text-gray-300 mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-2 mb-8">
                  {service.features.map((item, idx) => (
                    <li key={idx} className="text-sm text-gray-400 flex items-center gap-2">
                      <span className="text-blue-500">✓</span> {item}
                    </li>
                  ))}
                </ul>
              </div>

              <Link 
                href="/#contact"
                className="block text-center bg-blue-600/20 hover:bg-blue-600 border border-blue-500/30 py-3 rounded-xl font-medium transition"
              >
                Get Started
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}