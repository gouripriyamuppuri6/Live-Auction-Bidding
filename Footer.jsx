import React from 'react';
import { Link } from 'react-router-dom';
import { Gavel, Mail, Phone, MapPin } from 'lucide-react';

// Custom inline SVG brand icons since newer lucide-react versions deprecate/remove them
const TwitterIcon = () => (
    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
);

const InstagramIcon = () => (
    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
);

const FacebookIcon = () => (
    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
);

const LinkedinIcon = () => (
    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
    </svg>
);

const Footer = () => {
    return (
        <footer className="relative mt-20 border-t border-slate-900 bg-gradient-to-b from-[#0c0d14] to-[#06070a] text-slate-400">
            {/* Ambient background glow */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-primaryAccent/5 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondaryAccent/5 rounded-full blur-3xl pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    
                    {/* Brand / About */}
                    <div className="space-y-4">
                        <Link to="/" className="flex items-center gap-2 group">
                            <div className="bg-accentYellow p-2 rounded-lg text-black group-hover:scale-105 transition-transform duration-300">
                                <Gavel size={18} className="transform -rotate-45" />
                            </div>
                            <span className="text-lg font-black tracking-tight text-white">
                                BID<span className="text-accentYellow">/SYNC</span>
                            </span>
                        </Link>
                        <p className="text-sm leading-relaxed text-slate-400">
                            BidLive (BID/SYNC) is a premium real-time live auction platform. Experience instantaneous Socket.IO bidding streams, precise countdown triggers, and complete bid ladders.
                        </p>
                        <div className="flex items-center gap-3 pt-2">
                            <a href="#" className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-accentYellow transition-colors border border-slate-850">
                                <TwitterIcon />
                            </a>
                            <a href="#" className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-accentYellow transition-colors border border-slate-850">
                                <InstagramIcon />
                            </a>
                            <a href="#" className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-accentYellow transition-colors border border-slate-850">
                                <FacebookIcon />
                            </a>
                            <a href="#" className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-accentYellow transition-colors border border-slate-850">
                                <LinkedinIcon />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h4 className="text-sm font-bold text-white uppercase tracking-wider">Quick Links</h4>
                        <ul className="space-y-2.5 text-sm">
                            <li>
                                <Link to="/" className="hover:text-accentYellow transition-colors">Browse Live Auctions</Link>
                            </li>
                            <li>
                                <a href="#" className="hover:text-accentYellow transition-colors">How It Works</a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-accentYellow transition-colors">Security & Trust</a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-accentYellow transition-colors">User Agreement</a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-accentYellow transition-colors">Help Center / Support</a>
                            </li>
                        </ul>
                    </div>

                    {/* Categories */}
                    <div className="space-y-4">
                        <h4 className="text-sm font-bold text-white uppercase tracking-wider">Categories</h4>
                        <ul className="space-y-2.5 text-sm">
                            <li>
                                <a href="#" className="hover:text-accentYellow transition-colors">Electronics & Smart Tech</a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-accentYellow transition-colors">Collectibles & Fine Art</a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-accentYellow transition-colors">Fashion & Accessories</a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-accentYellow transition-colors">Automotive & Cycles</a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-accentYellow transition-colors">Luxury Homeware</a>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-4">
                        <h4 className="text-sm font-bold text-white uppercase tracking-wider">Contact Us</h4>
                        <ul className="space-y-3.5 text-sm">
                            <li className="flex items-start gap-3">
                                <MapPin size={16} className="text-accentYellow shrink-0 mt-0.5" />
                                <span>100 Luxury Avenue, Suite 500, London, UK</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={16} className="text-accentYellow shrink-0" />
                                <span>+1 (800) 555-BID-SYNC</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={16} className="text-accentYellow shrink-0" />
                                <span>support@bidsync.com</span>
                            </li>
                        </ul>
                    </div>

                </div>

                <div className="mt-16 pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
                    <p>© 2026 BID/SYNC Inc. All rights reserved. Designed for premium luxury bidding.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-accentYellow transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-accentYellow transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-accentYellow transition-colors">Cookie Preferences</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
