"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
const [selectedFormat, setSelectedFormat] = useState("reels");
  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <main className="min-h-screen bg-black text-white overflow-hidden font-sans">
      {/* Background Video Layer with Dark Overlay */}
      <motion.video
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.25 }}
        transition={{ duration: 2 }}
        autoPlay
        muted
        loop
        playsInline
        className="fixed inset-0 w-full h-full object-cover pointer-events-none"
      >
        <source src="/assets/hero.mp4" type="video/mp4" />
      </motion.video>

      <div className="fixed inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black pointer-events-none" />

{/* LIVE AVAILABILITY BANNER */}
      <div className="w-full bg-blue-950/40 border-b border-blue-500/20 py-2 text-center backdrop-blur-md relative z-30">
        <p className="text-[11px] font-semibold tracking-wider text-gray-300 flex items-center justify-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
          <span>AGENCY STATUS: <strong className="text-emerald-400">Taking On 10 New Client Retainers</strong> For This Month</span>
        </p>
      </div>
      {/* NAVBAR */}
      <nav className="relative z-20 w-full border-b border-white/10 backdrop-blur-xl sticky top-0">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse" />
            <h1 className="text-xl md:text-2xl font-black tracking-widest bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-400">
              PAVAN TIMELINE
            </h1>
          </div>

          <div className="hidden md:flex gap-8 text-sm font-medium text-gray-300">
            <Link href="/" className="hover:text-blue-400 transition">Home</Link>
            <Link href="/portfolio" className="hover:text-blue-400 transition">Portfolio</Link>
            <Link href="#pricing" className="hover:text-blue-400 transition">Pricing</Link>
            <Link href="#before-after" className="hover:text-blue-400 transition">Before/After</Link>
            <Link href="#faq" className="hover:text-blue-400 transition">FAQ</Link>
            <Link href="#contact" className="hover:text-blue-400 transition">Contact</Link>
          </div>

          <a href="#contact">
            <button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 px-6 py-2.5 rounded-xl font-semibold text-sm shadow-lg shadow-blue-600/20 hover:scale-105 transition">
              Book Consultation
            </button>
          </a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative z-10 min-h-[90vh] flex items-center py-20 px-6">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="md:col-span-7 text-center md:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-6">
              <span>★ FULL-SERVICE VIDEO EDITING AGENCY</span>
            </div>

            <h1 className="text-5xl sm:text-7xl font-extrabold leading-[1.05] tracking-tight mb-6">
              SCALING BRANDS THROUGH <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-300 to-white">
                HIGH-CONVERTING
              </span> <br />
              VIDEO CONTENT.
            </h1>

            <p className="text-gray-400 text-base sm:text-lg max-w-xl mx-auto md:mx-0 mb-8 leading-relaxed">
              Pavan Timeline is a premier post-production media agency. We partner with YouTubers, businesses, and creators to deliver high-retention reel edits, motion graphics, commercial ads, and channel branding.
            </p>

            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <Link href="/portfolio">
                <button className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-xl font-bold hover:scale-105 transition shadow-lg shadow-blue-600/30">
                  Explore Work Showcase
                </button>
              </Link>
              <a href="#pricing">
                <button className="border border-white/20 bg-white/5 hover:bg-white/10 px-8 py-4 rounded-xl font-bold hover:scale-105 transition backdrop-blur-md">
                  View Packages & Pricing
                </button>
              </a>
            </div>
          </motion.div>

          {/* Founder & Lead Editor Card */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="md:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-md rounded-3xl overflow-hidden border border-white/15 bg-gradient-to-b from-white/10 to-black/40 backdrop-blur-2xl p-3 shadow-2xl">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
                <img
                  src="/assets/profile.png"
                  alt="Pavan - Lead Editor & Founder"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-black/70 backdrop-blur-md border border-white/10">
                  <p className="text-sm font-bold text-white">PAVAN</p>
                  <p className="text-xs text-blue-400 font-medium">Founder & Head of Video Production</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* AGENCY METRICS BAR */}
      <section className="relative z-10 py-12 border-y border-white/10 bg-white/[0.02] backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-blue-400">3+ Years</h3>
            <p className="text-xs sm:text-sm text-gray-400 mt-1">Agency Industry Experience</p>
          </div>
          <div>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-blue-400">200+</h3>
            <p className="text-xs sm:text-sm text-gray-400 mt-1">Commercial & Reel Edits</p>
          </div>
          <div>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-blue-400">10M+</h3>
            <p className="text-xs sm:text-sm text-gray-400 mt-1">Total Views Generated</p>
          </div>
          <div>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-blue-400">100%</h3>
            <p className="text-xs sm:text-sm text-gray-400 mt-1">Client Retention Rate</p>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE OUR AGENCY */}
      <section className="relative z-10 py-24 px-6 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-blue-500 font-bold text-xs uppercase tracking-widest mb-2">Agency Advantage</p>
            <h2 className="text-3xl sm:text-5xl font-extrabold">Why Top Creators & Businesses Hire Us</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/10 hover:border-blue-500/40 transition">
              <div className="w-12 h-12 bg-blue-600/20 text-blue-400 rounded-2xl flex items-center justify-center font-bold text-xl mb-6">01</div>
              <h3 className="text-xl font-bold mb-3">High Retention Hook Editing</h3>
              <p className="text-gray-400 text-sm leading-relaxed">We optimize the first 3 seconds of every video to hook audience attention, cutting drop-off rates significantly.</p>
            </div>

            <div className="bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/10 hover:border-blue-500/40 transition">
              <div className="w-12 h-12 bg-blue-600/20 text-blue-400 rounded-2xl flex items-center justify-center font-bold text-xl mb-6">02</div>
              <h3 className="text-xl font-bold mb-3">Advanced Motion VFX & SFX</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Custom animated overlays, Kinetic typography, and sound effects built in After Effects & Premiere Pro.</p>
            </div>

            <div className="bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/10 hover:border-blue-500/40 transition">
              <div className="w-12 h-12 bg-blue-600/20 text-blue-400 rounded-2xl flex items-center justify-center font-bold text-xl mb-6">03</div>
              <h3 className="text-xl font-bold mb-3">Fast Turnaround & Scale</h3>
              <p className="text-gray-400 text-sm leading-relaxed">Systemized workflow that delivers professional edits in 24 to 48 hours without compromising quality.</p>
            </div>
          </div>
        </div>
      </section>

      {/* BEFORE VS AFTER EDITING SHOWCASE */}
      <section id="before-after" className="relative z-10 py-24 px-6 border-b border-white/10 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-blue-500 font-bold text-xs uppercase tracking-widest mb-2">The Difference</p>
          <h2 className="text-3xl sm:text-5xl font-extrabold mb-4">Before vs After Agency Cut</h2>
          <p className="text-gray-400 mb-16 max-w-xl mx-auto text-sm sm:text-base">
            See how our sound design, color grading, and dynamic cuts transform raw footage into viral-ready video content.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="bg-white/5 backdrop-blur-xl p-6 rounded-3xl border border-red-500/30 text-left">
              <div className="inline-block px-3 py-1 bg-red-500/20 text-red-400 text-xs font-bold rounded-lg mb-4 uppercase">
                Raw Client Footage
              </div>
              <ul className="space-y-3 text-sm text-gray-400 mb-6">
                <li className="flex items-center gap-2">❌ Slow pacing & boring pauses</li>
                <li className="flex items-center gap-2">❌ Dull audio with background noise</li>
                <li className="flex items-center gap-2">❌ No visual hooks or motion graphic popups</li>
                <li className="flex items-center gap-2">❌ Flat color profile</li>
              </ul>
            </div>

            <div className="bg-white/5 backdrop-blur-xl p-6 rounded-3xl border border-emerald-500/30 text-left">
              <div className="inline-block px-3 py-1 bg-emerald-500/20 text-emerald-400 text-xs font-bold rounded-lg mb-4 uppercase">
                Pavan Timeline Master Cut
              </div>
              <ul className="space-y-3 text-sm text-white font-medium mb-6">
                <li className="flex items-center gap-2">✅ High-retention hooks & snappy pacing</li>
                <li className="flex items-center gap-2">✅ Custom SFX & sound design layer</li>
                <li className="flex items-center gap-2">✅ Dynamic subtitles, B-rolls & 2D VFX</li>
                <li className="flex items-center gap-2">✅ Cinematic color grade profile</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

{/* INTERACTIVE PROJECT ESTIMATOR */}
      <section className="relative z-10 py-24 px-6 border-b border-white/10 bg-white/[0.01]">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-blue-500 font-bold text-xs uppercase tracking-widest mb-2">Instant Quote</p>
          <h2 className="text-3xl sm:text-5xl font-extrabold mb-4">Calculate Your Project Timeline</h2>
          <p className="text-gray-400 mb-12 text-sm sm:text-base">
            Select your video format to see estimated turnaround time and included features.
          </p>

          <div className="bg-white/5 backdrop-blur-2xl p-8 sm:p-10 rounded-3xl border border-white/10 text-left shadow-2xl">
            {/* Step 1: Format Selection */}
            <div className="mb-8">
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-4">
                1. Select Video Content Format
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Vertical Reels */}
                <button
                  type="button"
                  onClick={() => setSelectedFormat("reels")}
                  className={`p-5 rounded-2xl text-left border transition ${
                    selectedFormat === "reels"
                      ? "bg-blue-600/20 border-blue-500 shadow-lg shadow-blue-500/20"
                      : "bg-black/40 border-white/10 hover:border-white/30"
                  }`}
                >
                  <p className="font-bold text-sm text-white">📱 Vertical Reels / Shorts</p>
                  <p className="text-[11px] text-gray-400 mt-1">9:16 High Retention Cuts</p>
                </button>

                {/* YouTube Long-Form */}
                <button
                  type="button"
                  onClick={() => setSelectedFormat("youtube")}
                  className={`p-5 rounded-2xl text-left border transition ${
                    selectedFormat === "youtube"
                      ? "bg-blue-600/20 border-blue-500 shadow-lg shadow-blue-500/20"
                      : "bg-black/40 border-white/10 hover:border-white/30"
                  }`}
                >
                  <p className="font-bold text-sm text-white">🎬 YouTube Long-Form</p>
                  <p className="text-[11px] text-gray-400 mt-1">16:9 Talking Head / Vlogs</p>
                </button>

                {/* Commercial Ad Promo */}
                <button
                  type="button"
                  onClick={() => setSelectedFormat("commercial")}
                  className={`p-5 rounded-2xl text-left border transition ${
                    selectedFormat === "commercial"
                      ? "bg-blue-600/20 border-blue-500 shadow-lg shadow-blue-500/20"
                      : "bg-black/40 border-white/10 hover:border-white/30"
                  }`}
                >
                  <p className="font-bold text-sm text-white">🚀 Commercial Ad Promo</p>
                  <p className="text-[11px] text-gray-400 mt-1">Product & Brand Edits</p>
                </button>
              </div>
            </div>

            {/* Step 2: Dynamic Format Output Details */}
            <div className="bg-black/60 border border-white/10 p-6 sm:p-8 rounded-2xl grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              <div>
                <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold block mb-2">
                  Estimated Delivery Speed
                </span>
                <span className="text-2xl sm:text-3xl font-black text-emerald-400">
                  {selectedFormat === "reels" && "24 to 48 Hours"}
                  {selectedFormat === "youtube" && "2 to 4 Days"}
                  {selectedFormat === "commercial" && "3 to 5 Days"}
                </span>
              </div>
              <div>
                <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold block mb-2">
                  Included Package Perks
                </span>
                <div className="text-xs text-gray-300 space-y-1.5 font-medium">
                  {selectedFormat === "reels" && (
                    <>
                      <p>⚡ Kinetic Subtitles & Hook Pacing</p>
                      <p>⚡ Sound Effects (SFX) & Sound Design</p>
                      <p>⚡ 2 Free Revision Rounds included</p>
                    </>
                  )}
                  {selectedFormat === "youtube" && (
                    <>
                      <p>⚡ End-to-end Pacing & Documentary Cut</p>
                      <p>⚡ Custom Motion Graphics & Color Grading</p>
                      <p>⚡ Free High CTR Thumbnail Design</p>
                    </>
                  )}
                  {selectedFormat === "commercial" && (
                    <>
                      <p>⚡ High-end VFX & Product Compositing</p>
                      <p>⚡ Sound Mix & License-Free Audio</p>
                      <p>⚡ Multiple Aspect Ratio Cuts (16:9 & 9:16)</p>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Action CTA */}
            <a
              href="https://wa.me/919354519506"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-600/30 transition hover:scale-[1.01]"
            >
              Discuss {selectedFormat === "reels" ? "Reels" : selectedFormat === "youtube" ? "YouTube Long-Form" : "Commercial Ad"} Project on WhatsApp →
            </a>
          </div>
        </div>
      </section>
      {/* SERVICE PRICING PACKAGES */}
      <section id="pricing" className="relative z-10 py-24 px-6 border-b border-white/10">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-blue-500 font-bold text-xs uppercase tracking-widest mb-2">Transparent Pricing</p>
          <h2 className="text-3xl sm:text-5xl font-extrabold mb-4">Choose Your Production Package</h2>
          <p className="text-gray-400 mb-16 max-w-xl mx-auto text-sm sm:text-base">
            Select a package tailored for your content volume and growth goals.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Package 1 */}
            <div className="bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/10 text-left flex flex-col justify-between hover:border-blue-500/50 transition">
              <div>
                <h3 className="text-2xl font-bold mb-2">Shorts & Reels Pack</h3>
                <p className="text-gray-400 text-xs mb-6">Best for Instagram, TikTok & YouTube Shorts creators</p>
                <div className="text-3xl font-black text-blue-400 mb-6">Custom Quote</div>
                <ul className="space-y-3 text-sm text-gray-300 mb-8">
                  <li className="flex items-center gap-2">✔ High-retention vertical edits</li>
                  <li className="flex items-center gap-2">✔ Kinetic animated captions</li>
                  <li className="flex items-center gap-2">✔ Sound effects & sound design</li>
                  <li className="flex items-center gap-2">✔ 24-48 Hours Turnaround</li>
                </ul>
              </div>
              <a href="#contact">
                <button className="w-full bg-white/10 hover:bg-white/20 text-white font-bold py-3.5 rounded-xl border border-white/15 transition">
                  Order Reels Package
                </button>
              </a>
            </div>

            {/* Package 2 (Popular) */}
            <div className="bg-gradient-to-b from-blue-900/30 via-white/5 to-black backdrop-blur-xl p-8 rounded-3xl border-2 border-blue-500 text-left flex flex-col justify-between relative shadow-2xl shadow-blue-500/10">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[10px] uppercase font-bold tracking-widest px-4 py-1 rounded-full">
                Most Popular
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">YouTube Master Edits</h3>
                <p className="text-gray-400 text-xs mb-6">Complete end-to-end long form video production</p>
                <div className="text-3xl font-black text-blue-400 mb-6">Custom Quote</div>
                <ul className="space-y-3 text-sm text-gray-300 mb-8">
                  <li className="flex items-center gap-2">✔ Full document/talk-head editing</li>
                  <li className="flex items-center gap-2">✔ Custom Motion Graphics & VFX</li>
                  <li className="flex items-center gap-2">✔ Cinematic Color Grading</li>
                  <li className="flex items-center gap-2">✔ High CTR Thumbnail design</li>
                </ul>
              </div>
              <a href="#contact">
                <button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-blue-600/30 transition">
                  Order YouTube Package
                </button>
              </a>
            </div>

            {/* Package 3 */}
            <div className="bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/10 text-left flex flex-col justify-between hover:border-blue-500/50 transition">
              <div>
                <h3 className="text-2xl font-bold mb-2">Commercial Ads & Retainer</h3>
                <p className="text-gray-400 text-xs mb-6">Dedicated monthly editing bandwidth for brands</p>
                <div className="text-3xl font-black text-blue-400 mb-6">Monthly Bandwidth</div>
                <ul className="space-y-3 text-sm text-gray-300 mb-8">
                  <li className="flex items-center gap-2">✔ Dedicated lead editor</li>
                  <li className="flex items-center gap-2">✔ Unlimited revisions included</li>
                  <li className="flex items-center gap-2">✔ Brand kit & assets management</li>
                  <li className="flex items-center gap-2">✔ Priority 24h delivery</li>
                </ul>
              </div>
              <a href="#contact">
                <button className="w-full bg-white/10 hover:bg-white/20 text-white font-bold py-3.5 rounded-xl border border-white/15 transition">
                  Book Monthly Retainer
                </button>
              </a>
            </div>
          </div>
        </div>
      </section>
{/* 4-STEP AGENCY PRODUCTION PROCESS */}
      <section className="relative z-10 py-24 px-6 border-t border-white/10 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-blue-500 font-bold text-xs uppercase tracking-widest mb-2">Systemized Workflow</p>
          <h2 className="text-3xl sm:text-5xl font-extrabold mb-4">Our 4-Step Editing Process</h2>
          <p className="text-gray-400 mb-16 max-w-xl mx-auto text-sm sm:text-base">
            How we turn raw footage into high-converting video assets smoothly.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-left">
            {[
              {
                step: "01",
                title: "Raw File Drop & Brief",
                desc: "Share your footage via Google Drive/Dropbox along with your visual style preference and goals.",
              },
              {
                step: "02",
                title: "Hook & Pacing Cut",
                desc: "We trim dead air, optimize the first 3-second hook, and build a tight narrative structure.",
              },
              {
                step: "03",
                title: "VFX & Sound Design Layer",
                desc: "Adding kinetic typography, sound effects, B-rolls, motion graphics, and cinematic color grading.",
              },
              {
                step: "04",
                title: "Master Cut & Revisions",
                desc: "Receive the high-res 4K export. We polish any requested revisions until you are 100% satisfied.",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white/5 backdrop-blur-xl p-6 rounded-3xl border border-white/10 relative hover:border-blue-500/50 transition group"
              >
                <span className="text-4xl font-black text-blue-500/30 group-hover:text-blue-400 transition mb-4 block">
                  {item.step}
                </span>
                <h3 className="text-xl font-bold mb-2 text-white">{item.title}</h3>
                <p className="text-gray-400 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GUARANTEED SLA & RISK REVERSAL COMMITMENTS */}
      <section className="relative z-10 py-20 px-6 border-t border-white/10 bg-gradient-to-r from-blue-950/20 via-black to-blue-950/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-emerald-400 font-bold text-xs uppercase tracking-widest mb-2">Peace of Mind</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold">The Pavan Timeline Agency Guarantee</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-emerald-500/20 flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-emerald-500/10 text-emerald-400 rounded-2xl flex items-center justify-center text-2xl mb-4 font-bold">
                ⚡
              </div>
              <h3 className="text-lg font-bold text-white mb-2">24-48 Hr Express Delivery</h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                Strict adherence to deadlines. Never miss a publishing schedule with our fast turnaround.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-emerald-500/20 flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-emerald-500/10 text-emerald-400 rounded-2xl flex items-center justify-center text-2xl mb-4 font-bold">
                🔄
              </div>
              <h3 className="text-lg font-bold text-white mb-2">100% Satisfaction Guarantee</h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                Free revisions included until the video matches your brand's exact vision and standard.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-emerald-500/20 flex flex-col items-center text-center">
              <div className="w-14 h-14 bg-emerald-500/10 text-emerald-400 rounded-2xl flex items-center justify-center text-2xl mb-4 font-bold">
                🔒
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Strict Privacy & NDA Protection</h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                Your raw footage and unreleased video assets are 100% safe, secure, and confidential.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* OUR PRODUCTION TEAM SECTION */}
      <section className="relative z-10 py-24 px-6 border-t border-white/10 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-blue-500 font-bold text-xs uppercase tracking-widest mb-2">Our Experts</p>
          <h2 className="text-3xl sm:text-5xl font-extrabold mb-4">Meet The Production Team</h2>
          <p className="text-gray-400 mb-16 max-w-xl mx-auto text-sm sm:text-base">
            A dedicated team of visual storytellers, motion artists, and post-production specialists.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {[
              {
                name: "Pavan",
                role: "Founder & Lead Video Editor",
                exp: "3+ Years Experience",
                tools: "Premiere Pro, Storytelling",
                image: "/assets/profile.png",
              },
              {
                name: "Suman Mandal",
                role: "Senior VFX & Motion Artist",
                exp: "3D & 2D Animations",
                tools: "After Effects, Cinema 4D",
                image: "/assets/team-member2.png",
              },
              {
                name: "Raman Mandal",
                role: "Team Leader",
                exp: "Cinematic Grade",
                tools: "DaVinci Resolve, Audition",
                image: "/assets/team-member3.png",
              },
              {
                name: "Nikhil Kumar",
                role: "Lead generation",
                exp: "High Retention Focus",
                tools: "YouTube SEO",
                image: "/assets/team-member4.png",
              },
            ].map((member, idx) => (
              <div
                key={idx}
                className="bg-white/5 backdrop-blur-xl p-5 rounded-3xl border border-white/10 text-left hover:border-blue-500/50 transition group overflow-hidden"
              >
                <div className="w-full aspect-square rounded-2xl overflow-hidden mb-5 border border-white/10 bg-black">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-300"
                  />
                </div>

                <h3 className="text-xl font-bold mb-1 text-white">{member.name}</h3>
                <p className="text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
                  {member.role}
                </p>
                <div className="border-t border-white/10 pt-3 mt-3 text-xs text-gray-400 space-y-1">
                  <p>⚡ <span className="text-gray-300">{member.exp}</span></p>
                  <p>🛠️ <span className="text-gray-300">{member.tools}</span></p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
{/* RATING & SOCIAL PROOF METRICS */}
      <section className="relative z-10 py-16 px-6 border-b border-white/10 bg-white/[0.01]">
        <div className="max-w-5xl mx-auto text-center">
          <div className="bg-white/5 backdrop-blur-2xl p-8 rounded-3xl border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
            
            {/* Rating Highlight */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left">
              <div className="flex items-center gap-1 text-2xl mb-1">
                <span className="text-yellow-400">★ ★ ★ ★</span>
                <span className="text-yellow-400/40">★</span>
              </div>
              <p className="text-xl font-extrabold text-white">4.3 / 5.0 Rating</p>
              <p className="text-xs text-gray-400">Based on client retention & project satisfaction</p>
            </div>

            {/* Divider Line */}
            <div className="hidden md:block w-px h-16 bg-white/10"></div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 w-full md:w-auto text-center">
              <div>
                <p className="text-2xl font-black text-blue-400">50+</p>
                <p className="text-[11px] text-gray-400 font-medium">Projects Delivered</p>
              </div>
              <div>
                <p className="text-2xl font-black text-emerald-400">95%</p>
                <p className="text-[11px] text-gray-400 font-medium">On-Time Speed</p>
              </div>
              <div>
                <p className="text-2xl font-black text-indigo-400">100%</p>
                <p className="text-[11px] text-gray-400 font-medium">Free Revisions</p>
              </div>
            </div>

          </div>
        </div>
      </section>
      
      {/* FEATURED AGENCY WORK SHOWCASE */}
      <section className="relative z-10 py-24 px-6 border-t border-white/10 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-blue-500 font-bold text-xs uppercase tracking-widest mb-2">Agency Portfolio</p>
          <h2 className="text-3xl sm:text-5xl font-extrabold mb-12">Featured Video Projects</h2>

          {/* 1. SHORT FORM REELS & SHORTS (9:16) */}
          <div className="mb-16">
            <h3 className="text-xl font-bold text-left mb-6 text-gray-300 flex items-center gap-2">
              <span>📱</span> Vertical Reels & Shorts
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {["edit1.mp4", "edit2.mp4", "edit3.mp4"].map((video, index) => (
                <div key={index} className="overflow-hidden rounded-2xl border border-white/15 bg-black/80 shadow-2xl group hover:border-blue-500/50 transition">
                  <video
                    src={`/assets/${video}`}
                    controls
                    playsInline
                    className="w-full aspect-[9/16] object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* 2. LONG FORM YOUTUBE & COMMERCIALS (16:9) */}
          <div className="mb-12">
            <h3 className="text-xl font-bold text-left mb-6 text-gray-300 flex items-center gap-2">
              <span>🎬</span> Long-Form & YouTube Master Edits
            </h3>
            
            {/* 3 Columns Grid for 6 Videos */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                "long1.mp4",
                "long2.mp4",
                "long3.mp4",
                "long4.mp4",
                "long5.mp4",
                "long6.mp4"
              ].map((video, index) => (
                <div key={index} className="overflow-hidden rounded-2xl border border-white/15 bg-black/80 shadow-2xl group hover:border-blue-500/50 transition">
                  <video
                    src={`/assets/${video}`}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full aspect-video object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          <Link href="/portfolio">
            <button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white px-8 py-4 rounded-xl font-bold hover:scale-105 transition shadow-lg shadow-blue-600/30">
              View Complete Video Portfolio →
            </button>
          </Link>
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS (FAQ) */}
      <section id="faq" className="relative z-10 py-24 px-6 border-t border-white/10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-blue-500 font-bold text-xs uppercase tracking-widest mb-2">Got Questions?</p>
            <h2 className="text-3xl sm:text-5xl font-extrabold">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "What is your typical turnaround time for a video edit?",
                a: "For short-form content (Reels/Shorts), turnaround is usually 24 to 48 hours. Long-form YouTube edits take around 2-4 days depending on the project scope and complexity.",
              },
              {
                q: "How do I send my raw footage to the agency?",
                a: "You can upload raw files via Google Drive, Dropbox, or WeTransfer and share the link with us during project submission.",
              },
              {
                q: "How many revisions are included in a project?",
                a: "We offer up to 2 rounds of free revisions to ensure the final cut aligns perfectly with your vision.",
              },
              {
                q: "What editing software does your team use?",
                a: "Our agency uses industry-standard software including Adobe Premiere Pro, After Effects, DaVinci Resolve, and Adobe Photoshop.",
              },
            ].map((faq, index) => (
              <div
                key={index}
                className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-xl transition"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-5 text-left font-bold text-base sm:text-lg flex justify-between items-center hover:text-blue-400 transition"
                >
                  <span>{faq.q}</span>
                  <span className="text-xl">{openFaq === index ? "−" : "+"}</span>
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-5 text-gray-400 text-sm leading-relaxed border-t border-white/10 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT & CONSULTATION SECTION */}
      <section id="contact" className="relative z-10 py-24 px-6 border-t border-white/10">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-blue-500 font-bold text-xs uppercase tracking-widest mb-2">Let's Connect</p>
          <h2 className="text-4xl sm:text-6xl font-black mb-4">Hire Our Agency Today</h2>
          <p className="text-gray-400 mb-10 max-w-lg mx-auto">
            Ready to level up your video content? Chat with us directly on WhatsApp or submit your project details below.
          </p>

          <a
            href="https://wa.me/919354519506"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-emerald-600 hover:bg-emerald-500 px-8 py-4 rounded-xl font-bold text-white hover:scale-105 transition shadow-lg shadow-emerald-600/20 mb-12"
          >
            <span>💬 Instant WhatsApp Consultation</span>
          </a>

          {/* Clean Email Contact Form */}
          <div className="max-w-md mx-auto bg-white/5 backdrop-blur-2xl p-8 rounded-3xl border border-white/10 text-left shadow-2xl">
            <h3 className="text-2xl font-bold mb-6 text-center text-white">Send Project Brief</h3>
            
            <form action="https://api.web3forms.com/submit" method="POST" className="flex flex-col gap-4">
              <input type="hidden" name="access_key" value="d21d568b-e159-45a1-8cd5-c650bddd907f" />
              
              <div>
                <input 
                  type="text" 
                  name="name" 
                  required 
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition"
                  placeholder="Full Name"
                />
              </div>

              <div>
                <input 
                  type="tel" 
                  name="phone" 
                  required 
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition"
                  placeholder="Phone Number"
                />
              </div>

              <div>
                <input 
                  type="email" 
                  name="email" 
                  required 
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition"
                  placeholder="Email Address"
                />
              </div>

              <div>
                <textarea 
                  name="message" 
                  required 
                  rows={4}
                  className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition"
                  placeholder="Describe Your Project..."
                ></textarea>
              </div>

              <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />

              <button 
                type="submit"
                className="mt-2 w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-blue-600/30 hover:scale-[1.02] transition"
              >
                Send Proposal Request
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FLOATING INSTANT WHATSAPP CONSULTATION BUTTON */}
      <a
        href="https://wa.me/919354519506"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-emerald-500 hover:bg-emerald-400 text-white font-bold px-5 py-3.5 rounded-full shadow-2xl shadow-emerald-500/50 flex items-center gap-3 hover:scale-110 transition duration-300 border border-emerald-300/30"
      >
        <span className="text-xl">💬</span>
        <span className="hidden sm:inline text-xs font-bold uppercase tracking-wider">Chat with Pavan</span>
      </a>

{/* FLOATING INSTANT WHATSAPP CONSULTATION BUTTON */}
        <a
          href="https://wa.me/919354519506"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-50 bg-emerald-500 hover:bg-emerald-400 text-white font-bold px-5 py-3.5 rounded-full shadow-2xl shadow-emerald-500/50 flex items-center gap-2"
        >
          <span className="text-xl">💬</span>
          <span className="hidden sm:inline text-xs font-bold uppercase tracking-wider">Chat with Pavan</span>
        </a>

        {/* MODERN AGENCY FOOTER */}
        <footer className="relative z-10 bg-black border-t border-white/10 pt-16 pb-8 px-6 text-gray-400 font-sans">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            
            {/* Column 1: Brand & Socials */}
            <div className="space-y-4">
              <h3 className="text-2xl font-black text-white tracking-wider">
                PAVAN <span className="text-blue-500">TIMELINE</span>
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                High-retention video editing, motion graphics, and post-production agency for Youtubers, Brands, and Creators.
              </p>
              <div>
                <p className="text-xs font-bold text-white uppercase tracking-wider mb-3">Follow Us</p>
                <div className="flex items-center gap-3">
                  <a href="https://youtube.com/@PavanTimeline" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xs font-bold text-white hover:bg-blue-600 hover:border-blue-500 transition">YT</a>
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xs font-bold text-white hover:bg-blue-600 hover:border-blue-500 transition">IG</a>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xs font-bold text-white hover:bg-blue-600 hover:border-blue-500 transition">IN</a>
                </div>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="space-y-3">
              <p className="text-sm font-bold text-white uppercase tracking-wider mb-4">Quick Links</p>
              <ul className="space-y-2 text-xs font-medium">
                <li><a href="#" className="hover:text-blue-400 transition">Home</a></li>
                <li><a href="/portfolio" className="hover:text-blue-400 transition">Portfolio Showcase</a></li>
                <li><a href="#pricing" className="hover:text-blue-400 transition">Pricing Packages</a></li>
                <li><a href="#faq" className="hover:text-blue-400 transition">FAQs & Process</a></li>
              </ul>
            </div>

            {/* Column 3: Services */}
            <div className="space-y-3">
              <p className="text-sm font-bold text-white uppercase tracking-wider mb-4">Services</p>
              <ul className="space-y-2 text-xs font-medium">
                <li><span className="text-gray-300">📱 Vertical Reels & Shorts</span></li>
                <li><span className="text-gray-300">🎬 YouTube Long-Form Cuts</span></li>
                <li><span className="text-gray-300">🚀 Commercial Brand Ads</span></li>
                <li><span className="text-gray-300">✨ Motion Graphics & VFX</span></li>
                <li><span className="text-gray-300">🎨 High CTR Thumbnail Design</span></li>
              </ul>
            </div>

            {/* Column 4: Contact & CTA */}
            <div className="space-y-4">
              <p className="text-sm font-bold text-white uppercase tracking-wider mb-4">Get In Touch</p>
              <div className="space-y-2 text-xs">
                <p className="text-gray-300 flex items-center gap-2">📞 <span>+91 9354519506</span></p>
                <p className="text-gray-300 flex items-center gap-2">✉️ <span>nextgenedits075@gmail.com</span></p>
              </div>
              <div className="pt-2">
                <p className="text-[11px] font-semibold text-gray-400 mb-2">Ready to scale your content?</p>
                <a href="https://wa.me/919354519506" target="_blank" rel="noopener noreferrer" className="block text-center bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold py-2.5 px-4 rounded-xl shadow-lg transition">
                  Chat Direct on WhatsApp →
                </a>
              </div>
            </div>

          </div>

          <div className="max-w-7xl mx-auto border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-500 gap-4">
            <p>© {new Date().getFullYear()} Pavan Timeline. All Rights Reserved.</p>
            <p>Designed for High Retention Video Production</p>
          </div>
        </footer>

      </main>
    );
  }