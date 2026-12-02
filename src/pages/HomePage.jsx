import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Play,
  Star,
  Award,
  ShieldCheck,
  Compass,
  Wallet,
  MapPin,
  Maximize2,
  ZoomIn,
} from 'lucide-react';
import { expeditionsData } from '../data/treksData';
import { useTreks } from '../context/TreksContext';
import TrekCard from '../components/TrekCard';
import VideoModal from '../components/VideoModal';
import ExpeditionModal from '../components/ExpeditionModal';
import KarakoramWeatherWidget from '../components/KarakoramWeatherWidget';
import LightboxModal from '../components/LightboxModal';
import MobileCardSlider from '../components/MobileCardSlider';

const adventureCategories = [
  { key: 'All', label: 'All' },
  { key: 'Trek', label: 'Treks' },
  { key: 'Tour', label: 'Tours' },
  { key: 'Expedition', label: 'Expeditions' },
];

const expeditionWallPhotos = [
  {
    src: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80',
    caption: 'Concordia Twilight · 2024 Batch',
  },
  {
    src: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
    caption: 'Baltoro Granite Spires · Summer Expedition',
  },
  {
    src: 'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?auto=format&fit=crop&w=1200&q=80',
    caption: 'Gondogoro La Sunrise · 5,585m',
  },
  {
    src: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80',
    caption: 'Shimshal Pamir Lakes · Wakhi Trail',
  },
];

export default function HomePage() {
  const { treks, loadingData, formatPrice } = useTreks();
  const [videoOpen, setVideoOpen] = useState(false);
  const [selectedExpedition, setSelectedExpedition] = useState(null);
  const [wallLightboxIdx, setWallLightboxIdx] = useState(null);
  const [adventureTab, setAdventureTab] = useState('All');

  useEffect(() => {
    document.title = 'AscentK2 Treks | Karakoram Trekking & Mountaineering Expeditions';
  }, []);

  const featuredTreks = treks.filter((t) => t.featured);
  const heroPreviewTreks = featuredTreks.length > 0 ? featuredTreks : treks.slice(0, 3);
  const [heroSlideIndex, setHeroSlideIndex] = useState(0);

  const displayedAdventures = useMemo(() => {
    if (adventureTab === 'All') {
      return featuredTreks.length > 0 ? featuredTreks : treks.slice(0, 6);
    }
    const matching = treks.filter((t) => (t.category || 'Trek') === adventureTab);
    return matching.slice(0, 6);
  }, [treks, featuredTreks, adventureTab]);

  useEffect(() => {
    if (heroPreviewTreks.length === 0) return;
    const timer = setInterval(() => {
      setHeroSlideIndex((prev) => (prev + 1) % heroPreviewTreks.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroPreviewTreks.length]);

  const activeHeroTrek =
    heroPreviewTreks.length > 0
      ? heroPreviewTreks[heroSlideIndex % heroPreviewTreks.length]
      : null;

  const hotspotLink = (index) =>
    treks[index]?.slug ? `/treks/${treks[index].slug}` : '/treks';

  const renderExpeditionCard = (exp) => (
    <div className="group relative bg-[#2C4A3B] border border-white/15 rounded-lg overflow-hidden flex flex-col justify-between h-full">
      <div>
        <div
          onClick={() => setSelectedExpedition(exp)}
          className="relative aspect-[16/11] overflow-hidden cursor-pointer"
        >
          <img
            src={exp.image}
            alt={exp.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2C4A3B] via-black/15 to-transparent" />
          <span className="absolute top-4 left-4 bg-[#E87A56] text-[#2C4A3B] text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-sm">
            {exp.tag}
          </span>
        </div>

        <div className="p-6">
          <div className="flex items-center justify-between text-xs text-[#E87A56] uppercase tracking-widest font-medium mb-2">
            <span>{exp.duration}</span>
            <span>Elevation {exp.altitude}</span>
          </div>
          <h3
            onClick={() => setSelectedExpedition(exp)}
            className="font-serif text-2xl font-semibold text-white cursor-pointer hover:text-[#E87A56] transition"
          >
            {exp.name}
          </h3>
          <p className="mt-3 text-sm text-white/80 leading-relaxed">{exp.description}</p>
        </div>
      </div>

      <div className="px-6 py-4 border-t border-white/15 flex items-center justify-between">
        <span className="font-serif text-xl font-semibold text-[#E87A56]">
          From {formatPrice(exp.startingPrice)}
        </span>
        <button
          onClick={() => setSelectedExpedition(exp)}
          className="inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#E87A56] transition"
        >
          <span>View Expedition Brief</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );

  return (
    <div className="bg-[#FFFDF8]">
      {/* HERO SECTION (Brighter Sunlit Overlays) */}
      <section className="relative min-h-screen w-full overflow-hidden bg-[#2C4A3B] flex flex-col justify-between">
        <motion.div
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: 'easeOut' }}
          className="absolute inset-0"
        >
          <img
            src="https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=2000&q=85"
            alt="Karakoram mountains at golden twilight"
            className="w-full h-full object-cover object-center brightness-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2C4A3B]/62 via-[#2C4A3B]/28 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2C4A3B]/68 via-transparent to-[#2C4A3B]/22" />
        </motion.div>

        {/* Floating Hotspots */}
        <div className="hidden lg:block pointer-events-none">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Link
              to={hotspotLink(0)}
              className="pointer-events-auto absolute top-[26%] left-[55%] flex items-center gap-2 group"
            >
              <span className="relative flex h-4 w-4">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-60" />
                <span className="relative inline-flex rounded-full h-4 w-4 bg-white border-[4px] border-[#3B6E54]" />
              </span>
              <span className="px-3.5 py-1 rounded-full bg-[#2C4A3B]/70 backdrop-blur-md border border-white/25 text-xs font-medium text-white group-hover:border-[#E87A56] group-hover:text-[#E87A56] transition">
                K2 Summit · 8,611m
              </span>
            </Link>

            <Link
              to={hotspotLink(1)}
              className="pointer-events-auto absolute top-[49%] left-[58%] flex items-center gap-2 group"
            >
              <span className="px-3.5 py-1 rounded-full bg-[#2C4A3B]/70 backdrop-blur-md border border-white/25 text-xs font-medium text-white group-hover:border-[#E87A56] group-hover:text-[#E87A56] transition">
                Concordia &amp; Baltoro
              </span>
              <span className="inline-flex rounded-full h-3.5 w-3.5 bg-white border-[3px] border-[#3B6E54]" />
            </Link>

            <Link
              to={hotspotLink(2)}
              className="pointer-events-auto absolute top-[62%] left-[47%] flex items-center gap-2 group"
            >
              <span className="px-3.5 py-1 rounded-full bg-[#2C4A3B]/70 backdrop-blur-md border border-white/25 text-xs font-medium text-white group-hover:border-[#E87A56] group-hover:text-[#E87A56] transition">
                High Alpine Basecamps
              </span>
              <span className="inline-flex rounded-full h-3.5 w-3.5 bg-white border-[3px] border-[#3B6E54]" />
            </Link>
          </motion.div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-32 sm:pt-36 pb-10 flex-1 flex flex-col justify-between">
          <div className="max-w-2xl my-auto py-8">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-white/95 mb-5 flex items-center gap-2.5"
            >
              <span>EXPLORE THE KARAKORAM</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#E87A56]" />
              <span className="text-[#E87A56]">PAKISTAN</span>
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-serif text-4xl sm:text-6xl lg:text-[68px] font-bold text-white leading-[1.05] tracking-tight"
            >
              Conquer the <br />
              <span className="text-[#E87A56]">Roof</span> of the World
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="mt-5 text-base sm:text-lg text-white/90 max-w-lg leading-relaxed"
            >
              Guided treks &amp; expeditions across Gilgit-Baltistan, Pakistan.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.26 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/treks"
                className="inline-flex items-center gap-3.5 bg-[#E87A56] hover:bg-[#F29172] text-[#2C4A3B] font-semibold text-sm sm:text-base pl-6 pr-2 py-2 rounded-full transition-all duration-300 shadow-xl group hover:-translate-y-0.5"
              >
                <span>Explore Treks</span>
                <span className="w-9 h-9 rounded-full bg-[#2C4A3B] text-white flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>

              <button
                onClick={() => setVideoOpen(true)}
                className="inline-flex items-center gap-3 bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/30 text-white font-medium text-sm sm:text-base px-6 py-3 rounded-full transition-all duration-300 hover:-translate-y-0.5"
              >
                <span className="w-6 h-6 rounded-full bg-[#E87A56] text-[#2C4A3B] flex items-center justify-center">
                  <Play className="w-3 h-3 fill-current ml-0.5" />
                </span>
                <span>Watch Video</span>
              </button>
            </motion.div>
          </div>

          <div className="pt-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.34 }}
              className="bg-[#2C4A3B]/75 backdrop-blur-md border border-white/20 rounded-2xl px-5 py-4 sm:px-7 sm:py-5 grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-6 max-w-2xl"
            >
              <div className="flex items-start gap-2.5 sm:border-r sm:border-white/15 sm:pr-4">
                <Star className="w-5 h-5 text-[#E87A56] shrink-0 mt-0.5 fill-[#E87A56]" />
                <div>
                  <div className="text-lg sm:text-xl font-bold text-white leading-none">4.8</div>
                  <div className="text-[11px] text-white/75 mt-1">Average Rating</div>
                </div>
              </div>

              <div className="flex items-start gap-2.5 sm:border-r sm:border-white/15 sm:pr-4">
                <Award className="w-5 h-5 text-[#E87A56] shrink-0 mt-0.5" />
                <div>
                  <div className="text-lg sm:text-xl font-bold text-white leading-none">80+</div>
                  <div className="text-[11px] text-white/75 mt-1">Reviews</div>
                </div>
              </div>

              <div className="flex items-start gap-2.5 sm:border-r sm:border-white/15 sm:pr-4">
                <Compass className="w-5 h-5 text-[#E87A56] shrink-0 mt-0.5" />
                <div>
                  <div className="text-lg sm:text-xl font-bold text-white leading-none">5+ Yrs</div>
                  <div className="text-[11px] text-white/75 mt-1">Experience</div>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#E87A56] shrink-0 mt-0.5" />
                <div>
                  <div className="text-lg sm:text-xl font-bold text-white leading-none">DTS</div>
                  <div className="text-[11px] text-white/75 mt-1">Government Certified</div>
                </div>
              </div>
            </motion.div>

            {/* Bottom-Right Featured Trek Card */}
            {activeHeroTrek && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.38 }}
                className="hidden sm:block w-full max-w-[290px] bg-[#2C4A3B]/80 backdrop-blur-md border border-white/20 rounded-2xl p-3.5 shadow-2xl"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeHeroTrek.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Link
                      to={`/treks/${activeHeroTrek.slug}`}
                      className="relative block aspect-[16/10] rounded-xl overflow-hidden group"
                    >
                      <img
                        src={activeHeroTrek.cardImage}
                        alt={activeHeroTrek.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-[#2C4A3B]/75 backdrop-blur text-white flex items-center justify-center group-hover:bg-[#E87A56] group-hover:text-[#2C4A3B] transition">
                        <Maximize2 className="w-3.5 h-3.5" />
                      </span>
                    </Link>

                    <div className="mt-3 px-0.5">
                      <Link to={`/treks/${activeHeroTrek.slug}`}>
                        <h3 className="font-sans text-base font-semibold text-white hover:text-[#E87A56] transition">
                          {activeHeroTrek.name}
                        </h3>
                      </Link>
                      <p className="flex items-center gap-1.5 text-[11px] text-white/80 mt-1">
                        <MapPin className="w-3 h-3 text-[#E87A56] shrink-0" />
                        <span className="truncate">{activeHeroTrek.location}</span>
                      </p>
                      <p className="text-xs text-white/75 mt-2 line-clamp-2 leading-relaxed">
                        {activeHeroTrek.tagline}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="flex items-center justify-between mt-3 pt-2 border-t border-white/15 px-0.5">
                  <div className="flex items-center gap-1.5">
                    {heroPreviewTreks.map((t, idx) => (
                      <button
                        key={t.id}
                        aria-label={`Preview ${t.name}`}
                        onClick={() => setHeroSlideIndex(idx)}
                        className={`h-1.5 rounded-full transition-all ${
                          idx === heroSlideIndex
                            ? 'w-5 bg-[#E87A56]'
                            : 'w-1.5 bg-white/35 hover:bg-white/65'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold text-[#E87A56]">
                    From {formatPrice(activeHeroTrek.startingPrice)}
                  </span>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* BRIGHT LIVE KARAKORAM WEATHER & PASS STATUS */}
      <KarakoramWeatherWidget />

      {/* FIND YOUR NEXT ADVENTURE (With Treks / Tours / Expeditions Filter) */}
      <section className="py-20 lg:py-28 max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8"
        >
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E87A56]">
              Curated Routes
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#2C4A3B] mt-3">
              Find Your Next Adventure
            </h2>
            <p className="mt-3 text-base text-[#2C4A3B]/75 max-w-xl">
              Handpicked journeys through the world&apos;s most spectacular mountain landscapes.
            </p>
          </div>
          <Link
            to="/treks"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#3B6E54] border-b border-[#3B6E54] pb-1 hover:text-[#E87A56] hover:border-[#E87A56] transition self-start md:self-auto"
          >
            <span>View All {treks.length} Adventures</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        {/* Animated Category Filter Tabs: All / Treks / Tours / Expeditions */}
        <div className="flex flex-wrap items-center gap-2.5 mb-12">
          {adventureCategories.map((cat) => {
            const active = adventureTab === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => setAdventureTab(cat.key)}
                className={`relative px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-colors ${
                  active
                    ? 'text-white'
                    : 'bg-white text-[#2C4A3B]/80 border border-[#EAE3D2] hover:border-[#3B6E54]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="homeAdventureCategoryPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-[#3B6E54] rounded-full"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {loadingData ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-[420px] rounded-lg bg-[#EAE3D2]/45 animate-pulse border border-[#EAE3D2]"
              />
            ))}
          </div>
        ) : displayedAdventures.length > 0 ? (
          <motion.div
            key={adventureTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {displayedAdventures.map((trek, idx) => (
              <TrekCard key={trek.id} trek={trek} index={idx} />
            ))}
          </motion.div>
        ) : (
          <div className="bg-white border border-[#EAE3D2] rounded-xl p-12 text-center">
            <p className="font-serif text-2xl text-[#2C4A3B]">
              No {adventureTab}s added yet.
            </p>
            <Link
              to="/contact"
              className="mt-4 inline-block text-sm font-semibold text-[#3B6E54] underline"
            >
              Request a Custom {adventureTab}
            </Link>
          </div>
        )}
      </section>

      {/* FEATURED EXPEDITIONS (Mobile Peek Slider + Desktop Grid) */}
      <section id="expeditions" className="py-20 lg:py-28 bg-[#3B6E54] text-white">
        <div className="max-w-7xl mx-auto px-0 md:px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl mb-10 md:mb-14 px-6 md:px-0"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E87A56]">
              High-Altitude Mountaineering
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold mt-3">
              Summit the Giants
            </h2>
            <p className="mt-3 text-base text-white/85">
              Take on some of the world&apos;s most iconic mountain summits.
            </p>
          </motion.div>

          <MobileCardSlider
            items={expeditionsData}
            darkTheme={true}
            renderItem={(exp) => renderExpeditionCard(exp)}
          />

          <div className="hidden md:grid md:grid-cols-3 gap-8">
            {expeditionsData.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                {renderExpeditionCard(exp)}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 lg:py-28 max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E87A56]">
            The AscentK2 Standard
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#2C4A3B] mt-3">
            Adventure With Confidence
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: Award, title: 'Certified Guides', desc: 'DTS Government Certified mountain guides.' },
            { icon: ShieldCheck, title: 'Safety First', desc: 'Full evacuation planning and medical support.' },
            { icon: Compass, title: 'Local Expertise', desc: 'Born and raised in Gilgit-Baltistan.' },
            { icon: Wallet, title: 'Transparent Pricing', desc: 'No hidden costs. All-inclusive packages.' },
          ].map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="bg-white border border-[#EAE3D2] rounded-lg p-8 hover:border-[#E87A56] transition-colors shadow-sm"
            >
              <div className="w-12 h-12 rounded-full bg-[#3B6E54] text-white flex items-center justify-center mb-6">
                <item.icon className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-[#2C4A3B]">{item.title}</h3>
              <p className="mt-2.5 text-sm text-[#2C4A3B]/75 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* EXPEDITION PHOTO GALLERY WALL */}
      <section className="py-16 lg:py-24 bg-[#EAE3D2]/35 border-y border-[#EAE3D2]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#3B6E54]">
                Field Dispatches · Recent Expedition Gallery
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#2C4A3B] mt-2">
                Moments Above 5,000 Meters
              </h2>
            </div>
            <span className="text-xs text-[#2C4A3B]/65">Click any photo to expand</span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {expeditionWallPhotos.map((photo, idx) => (
              <button
                key={photo.caption}
                type="button"
                onClick={() => setWallLightboxIdx(idx)}
                className="group relative aspect-[4/3] rounded-lg overflow-hidden text-left shadow-sm"
              >
                <img
                  src={photo.src}
                  alt={photo.caption}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                  <ZoomIn className="w-4 h-4" />
                </span>
                <span className="absolute bottom-3 left-3 right-3 text-xs font-medium text-white">
                  {photo.caption}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative py-28 lg:py-36 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=85"
          alt="Dramatic Karakoram horizon"
          className="absolute inset-0 w-full h-full object-cover brightness-105"
        />
        <div className="absolute inset-0 bg-[#2C4A3B]/65" />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative z-10 max-w-3xl mx-auto px-6 text-center text-white"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#E87A56]">
            Bespoke Expedition Planning
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-semibold mt-4 leading-tight">
            Your Next Great Adventure Starts Here
          </h2>
          <p className="mt-4 text-base sm:text-lg text-white/90">
            Get a free custom itinerary within 24 hours.
          </p>
          <div className="mt-9">
            <Link
              to="/contact"
              className="inline-flex items-center gap-3.5 bg-[#E87A56] hover:bg-[#F29172] text-[#2C4A3B] font-semibold text-base pl-7 pr-2.5 py-2.5 rounded-full transition-all shadow-2xl group"
            >
              <span>Get a Free Itinerary</span>
              <span className="w-9 h-9 rounded-full bg-[#2C4A3B] text-white flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </motion.div>
      </section>

      <VideoModal open={videoOpen} onClose={() => setVideoOpen(false)} />
      <ExpeditionModal
        expedition={selectedExpedition}
        onClose={() => setSelectedExpedition(null)}
      />
      <LightboxModal
        images={expeditionWallPhotos.map((p) => p.src)}
        currentIndex={wallLightboxIdx}
        onClose={() => setWallLightboxIdx(null)}
        onChangeIndex={setWallLightboxIdx}
      />
    </div>
  );
}