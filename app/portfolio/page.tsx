"use client";

import { useState } from "react";
import Link from "next/link";

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  // Portfolio items data with specific categories & video sources
  const projects = [
    // REELS / SHORTS (9:16 Vertical)
    { id: 1, title: "Viral Short Cut 1", category: "reels", src: "/assets/edit1.mp4", isVertical: true },
    { id: 2, title: "Viral Short Cut 2", category: "reels", src: "/assets/edit2.mp4", isVertical: true },
    { id: 3, title: "Viral Short Cut 3", category: "reels", src: "/assets/edit3.mp4", isVertical: true },

    // YOUTUBE LONGFORM (16:9 Landscape)
    { id: 4, title: "YouTube Master Cut 1", category: "longform", src: "/assets/long1.mp4", isVertical: false },
    { id: 5, title: "YouTube Master Cut 2", category: "longform", src: "/assets/long2.mp4", isVertical: false },
    { id: 6, title: "YouTube Master Cut 3", category: "longform", src: "/assets/long3.mp4", isVertical: false },
    { id: 7, title: "YouTube Master Cut 4", category: "longform", src: "/assets/long4.mp4", isVertical: false },
    { id: 8, title: "YouTube Master Cut 5", category: "longform", src: "/assets/long5.mp4", isVertical: false },
    { id: 9, title: "YouTube Master Cut 6", category: "longform", src: "/assets/long6.mp4", isVertical: false },

    // COMMERCIAL ADS (16:9 or 9:16)
    { id: 10, title: "Brand Promo Ad", category: "commercial", src: "/assets/long1.mp4", isVertical: false },

    // GAMING / VFX (16:9 or 9:16)
    { id: 11, title: "Gaming Highlight VFX", category: "gaming", src: "/assets/long2.mp4", isVertical: false },
  ];

  // Filter videos according to selected category
  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((item) => item.category === activeCategory);

  return (
    <main className="min-h-screen bg-black text-white py-16 px-6 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-12 gap-6">
          <div>
            <Link href="/" className="text-blue-500 font-bold text-xs uppercase tracking-widest hover:underline mb-2 block">
              ← Back to Home
            </Link>
            <h1 className="text-4xl sm:text-6xl font-extrabold">Client Showcase</h1>
          </div>
          <a
            href="https://wa.me/919354519506"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-6 py-3 rounded-xl shadow-lg transition"
          >
            Get Custom Quote
          </a>
        </div>

        {/* Filter Navigation Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {[
            { label: "ALL", key: "all" },
            { label: "REELS / SHORTS", key: "reels" },
            { label: "YOUTUBE LONGFORM", key: "longform" },
            { label: "COMMERCIAL ADS", key: "commercial" },
            { label: "GAMING / VFX", key: "gaming" },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveCategory(tab.key)}
              className={`px-6 py-3 rounded-full text-xs font-black uppercase tracking-wider transition ${
                activeCategory === tab.key
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-500/40 border border-blue-400"
                  : "bg-white/5 text-gray-400 border border-white/10 hover:border-white/30 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Dynamic Responsive Video Grid */}
        <div
          className={`grid gap-6 ${
            activeCategory === "reels"
              ? "grid-cols-1 sm:grid-cols-3"
              : activeCategory === "longform"
              ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
              : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {filteredProjects.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-2xl border border-white/15 bg-black/80 shadow-2xl group hover:border-blue-500/50 transition"
            >
              <video
                src={item.src}
                controls
                playsInline
                preload="metadata"
                className={`w-full object-cover ${
                  item.isVertical ? "aspect-[9/16]" : "aspect-video"
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}