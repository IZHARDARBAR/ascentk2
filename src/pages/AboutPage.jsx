import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function AboutPage() {
  useEffect(() => {
    document.title = 'About Us & Safety Standards | AscentK2 Treks';
  }, []);

  const stats = [
    { value: '4.8', label: 'Average Rating' },
    { value: '80+', label: 'Reviews' },
    { value: '5+ Yrs', label: 'Experience' },
    { value: 'GC', label: 'Government Certified' },
  ];

  return (
    <div className="bg-[#FFFDF8]">
      {/* Hero */}
      <section className="relative pt-40 pb-28 lg:pt-48 lg:pb-36 bg-[#2C4A3B] text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?auto=format&fit=crop&w=1800&q=85"
          alt="Karakoram ridge at sunrise"
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2C4A3B] via-[#2C4A3B]/60 to-[#2C4A3B]/50" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-10">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#E87A56]">
            Our Heritage · Gilgit-Baltistan
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-semibold mt-4 leading-tight">
            Born in the Mountains. <br />
            <span className="text-[#E87A56]">Driven by Adventure.</span>
          </h1>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 lg:py-28 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-6"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E87A56]">
              Our Story
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#2C4A3B] leading-snug">
              Making the Karakoram accessible with uncompromising mountain safety.
            </h2>
            <p className="text-base text-[#2C4A3B]/80 leading-relaxed">
              Founded in Gilgit, AscentK2 Treks was born from a simple belief: the Karakoram
              should be accessible to every adventurer, not just elite mountaineers.
            </p>
            <p className="text-base text-[#2C4A3B]/80 leading-relaxed">
              Backed by 5+ years of hands-on guiding experience, a 4.8 average rating, and 80+
              verified trekker reviews, we take pride in delivering safe, authentic journeys across
              northern Pakistan.
            </p>
            <p className="text-base text-[#2C4A3B]/80 leading-relaxed">
              Our routes span the Baltoro Glacier, K2 Base Camp, and the hidden valleys of
              Shimshal—combining native Balti and Wakhi mountain wisdom with Government Certified
              (DTS) safety and operational standards.
            </p>
          </motion.div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80"
              alt="Alpine valley trail in Gilgit-Baltistan"
              className="rounded-lg w-full h-72 object-cover mt-8 shadow-md"
            />
            <img
              src="https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?auto=format&fit=crop&w=900&q=80"
              alt="Snowy Karakoram high peaks"
              className="rounded-lg w-full h-80 object-cover shadow-md"
            />
          </div>
        </div>
      </section>

      {/* By The Numbers */}
      <section className="bg-[#3B6E54] text-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E87A56]">
              By The Numbers
            </span>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="p-6 border border-white/10 rounded-lg bg-white/5"
              >
                <div className="font-serif text-4xl sm:text-5xl font-bold text-[#E87A56]">
                  {stat.value}
                </div>
                <div className="mt-2 text-xs sm:text-sm uppercase tracking-widest text-white/80">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#EAE3D2]/40 border-t border-[#EAE3D2] text-center px-6">
        <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#2C4A3B]">
          Let&apos;s Plan Your Adventure
        </h2>
        <p className="mt-3 text-[#2C4A3B]/70 max-w-lg mx-auto">
          Speak directly with our Gilgit expedition desk to tailor your Karakoram journey.
        </p>
        <div className="mt-8">
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 bg-[#3B6E54] hover:bg-[#2C4A3B] text-white font-semibold px-8 py-3.5 rounded-full transition"
          >
            <span>Contact Us</span>
            <ArrowRight className="w-4 h-4 text-[#E87A56]" />
          </Link>
        </div>
      </section>
    </div>
  );
}