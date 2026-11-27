import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Tag, ArrowUpRight, User, Gavel } from 'lucide-react';

const AuctionCard = ({ auction }) => {
    const [timeLeft, setTimeLeft] = useState(null);
    const [isEnded, setIsEnded] = useState(false);

    useEffect(() => {
        const calculateRemaining = () => {
            const now = new Date();
            const end = new Date(auction.end_time);
            const diff = end - now;

            if (diff <= 0) {
                setIsEnded(true);
                setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
                return;
            }

            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
            const minutes = Math.floor((diff / (1000 * 60)) % 60);
            const seconds = Math.floor((diff / 1000) % 60);

            setTimeLeft({ days, hours, minutes, seconds });
        };

        calculateRemaining();
        const interval = setInterval(calculateRemaining, 1000);

        return () => clearInterval(interval);
    }, [auction.end_time]);

    const formatTimer = () => {
        if (!timeLeft) return '00:00:00';
        const { days, hours, minutes, seconds } = timeLeft;
        
        if (isEnded || auction.status === 'completed') {
            return 'CLOSED';
        }

        const totalHours = (days * 24 + hours).toString().padStart(2, '0');
        const mins = minutes.toString().padStart(2, '0');
        const secs = seconds.toString().padStart(2, '0');

        return `${totalHours}:${mins}:${secs}`;
    };

    return (
        <div className="glass glass-hover rounded-2xl overflow-hidden shadow-2xl flex flex-col h-full group border border-slate-900/60">
            {/* Image Section with Overlay (from Screen 4) */}
            <div className="relative h-60 overflow-hidden bg-slate-950">
                <img 
                    src={auction.image_url || "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=600&auto=format&fit=crop&q=60"} 
                    alt={auction.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    onError={(e) => {
                        e.target.src = "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=600&auto=format&fit=crop&q=60";
                    }}
                />
                
                {/* Bottom text overlays directly on the image */}
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent flex items-end justify-between px-5 pb-4">
                    <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest flex items-center gap-1">
                        <Tag size={10} className="text-accentYellow" />
                        {auction.category_name || "General"}
                    </span>
                    <div className="flex items-center">
                        {isEnded || auction.status === 'completed' ? (
                            <span className="text-[9px] uppercase font-black text-slate-400 bg-slate-900/90 px-2 py-0.5 rounded border border-slate-800 tracking-wider">
                                Ended
                            </span>
                        ) : (
                            <span className="text-[9px] uppercase font-black text-accentYellow bg-black/80 px-2 py-0.5 rounded border border-accentYellow/20 tracking-wider animate-pulse-slow">
                                LIVE · {formatTimer()}
                            </span>
                        )}
                    </div>
                </div>
            </div>

            {/* Info Section */}
            <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                    <h3 className="text-md font-extrabold text-white mb-2 line-clamp-1 group-hover:text-accentYellow transition-colors duration-300">
                        {auction.title}
                    </h3>
                    <p className="text-slate-400 text-xs mb-4 line-clamp-2 leading-relaxed">
                        {auction.description}
                    </p>
                </div>

                <div className="space-y-4">
                    {/* Current Bid & Bids Count (from Screen 4) */}
                    <div className="grid grid-cols-2 gap-4 border-t border-slate-900 pt-4">
                        <div>
                            <span className="text-slate-500 text-[9px] uppercase tracking-wider block font-bold">
                                Current Bid
                            </span>
                            <span className="text-md font-black text-white mt-1 block">
                                ₹{parseFloat(auction.current_price).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </span>
                        </div>
                        <div className="text-right">
                            <span className="text-slate-500 text-[9px] uppercase tracking-wider block font-bold">
                                Bids
                            </span>
                            <span className="text-md font-black text-slate-300 mt-1 block">
                                {auction.bid_count || 0}
                            </span>
                        </div>
                    </div>

                    {/* Seller details */}
                    <div className="flex items-center gap-1.5 text-slate-500 text-[11px] border-t border-slate-900/50 pt-3">
                        <User size={12} className="text-slate-600" />
                        <span className="truncate">Seller: <strong className="text-slate-400 font-bold">{auction.seller_name}</strong></span>
                    </div>

                    {/* View Details / Bid Now CTA */}
                    <Link 
                        to={`/auction/${auction.id}`}
                        className="btn-primary w-full py-2.5 text-xs font-black flex items-center justify-center gap-1.5 text-black"
                    >
                        <Gavel size={12} className="transform -rotate-45" />
                        Bid Now
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default AuctionCard;
