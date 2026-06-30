import { Link } from 'react-router-dom';
import { MapPin, Calendar, Tag, ArrowRight, Search, Package } from 'lucide-react';

const ItemCard = ({ item, index = 0 }) => {
  const isLost = item.type === 'lost';

  const statusConfig = {
    active: { bg: 'bg-emerald-500/15', text: 'text-emerald-400', dot: 'bg-emerald-400' },
    resolved: { bg: 'bg-sky-500/15', text: 'text-sky-400', dot: 'bg-sky-400' },
    pending: { bg: 'bg-amber-500/15', text: 'text-amber-400', dot: 'bg-amber-400' },
  };

  const status = statusConfig[item.status] || statusConfig.pending;

  return (
    <div
      className="group relative rounded-2xl overflow-hidden
        bg-[#16181D] border border-white/[0.06]
        hover:border-white/[0.12]
        hover:-translate-y-2
        hover:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.6)]
        transition-all duration-500 ease-out"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* ── Image Section ── */}
      <div className="relative h-52 overflow-hidden">
        {item.image ? (
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover
              group-hover:scale-105 transition-transform duration-700 ease-out"
          />
        ) : (
          <div
            className={`w-full h-full flex items-center justify-center
              ${isLost
                ? 'bg-gradient-to-br from-rose-500/10 via-transparent to-rose-500/5'
                : 'bg-gradient-to-br from-emerald-500/10 via-transparent to-emerald-500/5'
              }`}
          >
            {isLost
              ? <Search className="w-14 h-14 text-rose-400/30" />
              : <Package className="w-14 h-14 text-emerald-400/30" />
            }
          </div>
        )}

        {/* Bottom gradient fade into card */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#16181D] via-transparent to-transparent opacity-80" />

        {/* Type Badge — top left */}
        <div className="absolute top-3 left-3">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg
              text-[11px] font-bold uppercase tracking-widest text-white backdrop-blur-md
              ${isLost
                ? 'bg-rose-500/80 shadow-[0_4px_20px_-4px_rgba(244,63,94,0.5)]'
                : 'bg-emerald-500/80 shadow-[0_4px_20px_-4px_rgba(16,185,129,0.5)]'
              }`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${isLost ? 'bg-white/60' : 'bg-white/60'}`} />
            {item.type}
          </span>
        </div>

        {/* Status Badge — top right */}
        <div className="absolute top-3 right-3">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg
              text-[11px] font-semibold uppercase tracking-wider backdrop-blur-md
              ${status.bg} ${status.text}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
            {item.status}
          </span>
        </div>
      </div>

      {/* ── Content Section ── */}
      <div className="px-5 pt-4 pb-5">
        {/* Title */}
        <h3
          className="text-[17px] font-semibold text-[#F0EDE8] leading-snug mb-1.5
            line-clamp-1 group-hover:text-amber-400 transition-colors duration-300"
        >
          {item.title}
        </h3>

        {/* Description */}
        <p className="text-[13px] text-[#6B6966] leading-relaxed mb-4 line-clamp-2">
          {item.description}
        </p>

        {/* Meta Info */}
        <div className="space-y-2.5 mb-5">
          <div className="flex items-center text-[13px] text-[#8A8680]">
            <MapPin className="w-3.5 h-3.5 mr-2.5 text-amber-400/70 shrink-0" />
            <span className="truncate">{item.location}</span>
          </div>
          <div className="flex items-center text-[13px] text-[#8A8680]">
            <Calendar className="w-3.5 h-3.5 mr-2.5 text-amber-400/70 shrink-0" />
            <span>
              {new Date(item.date).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </span>
          </div>
          <div className="flex items-center text-[13px] text-[#8A8680]">
            <Tag className="w-3.5 h-3.5 mr-2.5 text-amber-400/70 shrink-0" />
            <span className="capitalize">{item.category}</span>
          </div>
        </div>

        {/* CTA Button */}
        <Link
          to={`/item/${item._id}`}
          className="relative flex items-center justify-center gap-2 w-full py-2.5 rounded-xl
            border border-amber-400/30 text-amber-400
            text-[13px] font-semibold tracking-wide
            bg-transparent
            hover:bg-amber-400 hover:text-[#0F1115] hover:border-amber-400
            hover:shadow-[0_4px_25px_-5px_rgba(232,168,56,0.4)]
            transition-all duration-300 group/btn overflow-hidden"
        >
          <span className="relative z-10">View Details</span>
          <ArrowRight className="relative z-10 w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform duration-300" />
        </Link>
      </div>

      {/* ── Hover accent line (top edge glow) ── */}
      <div
        className={`absolute top-0 inset-x-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500
          ${isLost
            ? 'bg-gradient-to-r from-transparent via-rose-400 to-transparent'
            : 'bg-gradient-to-r from-transparent via-emerald-400 to-transparent'
          }`}
      />
    </div>
  );
};

export default ItemCard;