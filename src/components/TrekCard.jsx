import { Link } from 'react-router-dom';
import { Clock, ArrowRight, Mountain, Calendar, ArrowLeftRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTreks } from '../context/TreksContext';

const difficultyColors = {
  Easy: 'bg-[#3B6E54] text-white',
  Moderate: 'bg-[#4D8568] text-white',
  Hard: 'bg-[#2C4A3B] text-[#E87A56] border border-[#E87A56]/50',
  Extreme: 'bg-[#E87A56] text-[#2C4A3B]',
};

export default function TrekCard({ trek, index = 0 }) {
  const { formatPrice, compareIds, toggleCompare } = useTreks();
  const nextDeparture = trek.departures?.[0];
  const isComparing = compareIds.includes(trek.id);
  const categoryLabel = trek.category || 'Trek';

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      className="group bg-white border border-[#EAE3D2] rounded-lg overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-500"
    >
      <div>
        <Link to={`/treks/${trek.slug}`} className="block relative aspect-[4/3] overflow-hidden">
          <img
            src={trek.cardImage}
            alt={trek.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2C4A3B]/70 via-transparent to-transparent opacity-80" />

          <span
            className={`absolute top-4 left-4 text-[11px] uppercase tracking-widest font-semibold px-3 py-1 rounded-sm ${
              difficultyColors[trek.difficulty] || 'bg-[#2C4A3B] text-white'
            }`}
          >
            {trek.difficulty}
          </span>

          {nextDeparture && (
            <span className="absolute top-4 right-4 bg-[#2C4A3B]/85 backdrop-blur-sm text-white text-[10px] font-medium px-2.5 py-1 rounded-sm border border-white/15">
              {nextDeparture.spotsLeft} Spots Left
            </span>
          )}

          <div className="absolute bottom-3.5 left-4 right-4 flex items-center gap-1.5 text-xs text-white/95">
            <Mountain className="w-3.5 h-3.5 text-[#E87A56] shrink-0" />
            <span className="truncate">{trek.maxAltitude}</span>
          </div>
        </Link>

        <div className="p-6">
          <div className="flex items-center gap-2 text-xs font-medium text-[#3B6E54]/80 uppercase tracking-wider mb-2">
            <Clock className="w-3.5 h-3.5 text-[#E87A56]" />
            <span>{trek.durationLabel}</span>
            <span>·</span>
            <span className="text-[#E87A56] font-semibold">{categoryLabel}</span>
            <span>·</span>
            <span className="truncate">{trek.bestSeason}</span>
          </div>

          <Link to={`/treks/${trek.slug}`}>
            <h3 className="font-serif text-2xl font-semibold text-[#2C4A3B] group-hover:text-[#3B6E54] transition-colors">
              {trek.name}
            </h3>
          </Link>

          <p className="mt-2.5 text-sm text-[#2C4A3B]/75 leading-relaxed line-clamp-2">
            {trek.tagline}
          </p>

          <div className="mt-3 flex items-center justify-between gap-2">
            {nextDeparture && (
              <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#3B6E54] bg-[#FFFDF8] border border-[#EAE3D2] px-2.5 py-1 rounded">
                <Calendar className="w-3 h-3 text-[#E87A56]" />
                <span>Next: {nextDeparture.dates}</span>
              </div>
            )}

            <button
              type="button"
              onClick={() => toggleCompare(trek.id)}
              className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded border transition ${
                isComparing
                  ? 'bg-[#3B6E54] text-white border-[#3B6E54]'
                  : 'bg-white text-[#2C4A3B]/70 border-[#EAE3D2] hover:border-[#3B6E54]'
              }`}
            >
              <ArrowLeftRight className="w-3 h-3" />
              <span>{isComparing ? 'Added' : 'Compare'}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="px-6 py-4 bg-[#FFFDF8] border-t border-[#EAE3D2] flex items-center justify-between">
        <div>
          <span className="block text-[11px] uppercase tracking-wider text-[#2C4A3B]/60">
            Starting From
          </span>
          <span className="font-serif text-xl font-semibold text-[#3B6E54]">
            {formatPrice(trek.startingPrice)}
          </span>
        </div>

        <Link
          to={`/treks/${trek.slug}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#3B6E54] hover:text-[#E87A56] transition-colors"
        >
          <span>View Details</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.article>
  );
}