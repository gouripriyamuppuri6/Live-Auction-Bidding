import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Gavel, LogOut, LayoutDashboard, PlusCircle, User, ShieldAlert, LogIn, Menu, X } from 'lucide-react';

const Navbar = () => {
    const { user, logout, isAuthenticated, isAdmin, isSeller } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    const handleLogout = async () => {
        await logout();
        setIsMobileOpen(false);
        navigate('/login');
    };

    const isActive = (path) => location.pathname === path;

    return (
        <header className="glass-header sticky top-0 z-50 px-6 py-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                {/* Brand Logo */}
                <Link to="/" className="flex items-center gap-2 group select-none">
                    <div className="bg-accentYellow p-2 rounded-xl text-black group-hover:scale-105 transition-transform duration-300 shadow-[0_0_15px_rgba(197,255,0,0.2)]">
                        <Gavel size={18} className="transform -rotate-45" />
                    </div>
                    <span className="text-xl font-black tracking-tight text-white">
                        BID<span className="text-accentYellow">/SYNC</span>
                    </span>
                </Link>

                {/* Navigation Links - Desktop */}
                <nav className="hidden md:flex items-center gap-8">
                    <Link 
                        to="/" 
                        className={`font-semibold text-sm transition-all duration-300 relative py-1 ${
                            isActive('/') 
                                ? 'text-white border-b-2 border-accentYellow' 
                                : 'text-slate-400 hover:text-slate-100'
                        }`}
                    >
                        Browse Auctions
                    </Link>

                    {isAuthenticated && isSeller && (
                        <>
                            <Link 
                                to="/seller-dashboard" 
                                className={`font-semibold text-sm flex items-center gap-1.5 transition-all duration-300 py-1 ${
                                    isActive('/seller-dashboard') 
                                        ? 'text-white border-b-2 border-accentYellow' 
                                        : 'text-slate-400 hover:text-slate-100'
                                }`}
                            >
                                <LayoutDashboard size={15} />
                                Seller Panel
                            </Link>
                            <Link 
                                to="/create-auction" 
                                className={`font-semibold text-sm flex items-center gap-1.5 transition-all duration-300 py-1 ${
                                    isActive('/create-auction') 
                                        ? 'text-white border-b-2 border-accentYellow' 
                                        : 'text-slate-400 hover:text-slate-100'
                                }`}
                            >
                                <PlusCircle size={15} />
                                Create Auction
                            </Link>
                        </>
                    )}

                    {isAuthenticated && isAdmin && (
                        <Link 
                            to="/admin-dashboard" 
                            className={`font-semibold text-sm flex items-center gap-1.5 transition-all duration-300 py-1 ${
                                isActive('/admin-dashboard') 
                                    ? 'text-white border-b-2 border-accentYellow' 
                                    : 'text-slate-400 hover:text-slate-100'
                            }`}
                        >
                            <ShieldAlert size={15} />
                            Admin Console
                        </Link>
                    )}
                </nav>

                {/* User Options / Actions - Desktop */}
                <div className="hidden md:flex items-center gap-4">
                    {isAuthenticated ? (
                        <div className="flex items-center gap-4">
                            {/* Role Badge */}
                            <div className="flex flex-col items-end">
                                <span className="text-sm font-bold text-slate-100">{user.name}</span>
                                <span className={`text-[9px] uppercase font-black tracking-widest px-2.5 py-0.5 mt-0.5 rounded-md ${
                                    user.role === 'admin' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' :
                                    user.role === 'seller' ? 'bg-cyan-500/10 text-cyan-450 border border-cyan-500/20' :
                                    'bg-accentYellow/10 text-accentYellow border border-accentYellow/20'
                                }`}>
                                    {user.role}
                                </span>
                            </div>

                            <button 
                                onClick={handleLogout}
                                className="p-2.5 rounded-xl bg-slate-950 hover:bg-slate-900 text-slate-400 hover:text-white transition-all duration-300 border border-slate-900 hover:border-slate-800"
                                title="Sign Out"
                            >
                                <LogOut size={16} />
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-3">
                            <Link to="/login" className="btn-secondary text-sm py-2 px-5 flex items-center gap-1.5 border-none bg-transparent hover:bg-white/5 text-slate-300 hover:text-white">
                                <LogIn size={15} />
                                Login
                            </Link>
                            <Link to="/register" className="btn-primary text-sm py-2 px-5 bg-accentYellow hover:bg-accentYellowHover text-black">
                                Register
                            </Link>
                        </div>
                    )}
                </div>

                {/* Hamburger Toggle - Mobile */}
                <button 
                    onClick={() => setIsMobileOpen(!isMobileOpen)}
                    className="md:hidden p-2.5 rounded-xl bg-slate-950/80 border border-slate-900 text-slate-400 hover:text-white transition-all"
                >
                    {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
            </div>

            {/* Mobile Menu Panel */}
            {isMobileOpen && (
                <div className="md:hidden mt-4 pt-4 border-t border-slate-900/60 flex flex-col gap-4 animate-fadeIn">
                    <Link 
                        to="/" 
                        onClick={() => setIsMobileOpen(false)}
                        className={`px-4 py-2.5 rounded-xl font-bold text-sm transition-colors ${
                            isActive('/') 
                                ? 'bg-slate-900 text-accentYellow' 
                                : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                        }`}
                    >
                        Browse Auctions
                    </Link>

                    {isAuthenticated && isSeller && (
                        <>
                            <Link 
                                to="/seller-dashboard" 
                                onClick={() => setIsMobileOpen(false)}
                                className={`px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-colors ${
                                    isActive('/seller-dashboard') 
                                        ? 'bg-slate-900 text-accentYellow' 
                                        : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                                }`}
                            >
                                <LayoutDashboard size={16} />
                                Seller Panel
                            </Link>
                            <Link 
                                to="/create-auction" 
                                onClick={() => setIsMobileOpen(false)}
                                className={`px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-colors ${
                                    isActive('/create-auction') 
                                        ? 'bg-slate-900 text-accentYellow' 
                                        : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                                }`}
                            >
                                <PlusCircle size={16} />
                                Create Auction
                            </Link>
                        </>
                    )}

                    {isAuthenticated && isAdmin && (
                        <Link 
                            to="/admin-dashboard" 
                            onClick={() => setIsMobileOpen(false)}
                            className={`px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-colors ${
                                isActive('/admin-dashboard') 
                                    ? 'bg-slate-900 text-accentYellow' 
                                    : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                                }`}
                        >
                            <ShieldAlert size={16} />
                            Admin Console
                        </Link>
                    )}

                    {/* Mobile authentication block */}
                    <div className="border-t border-slate-900/60 pt-4 mt-2 px-4 flex flex-col gap-3">
                        {isAuthenticated ? (
                            <div className="flex items-center justify-between">
                                <div className="flex flex-col">
                                    <span className="text-sm font-bold text-slate-100">{user.name}</span>
                                    <span className="text-[9px] uppercase font-semibold text-slate-500 tracking-wider mt-0.5">{user.role}</span>
                                </div>
                                <button 
                                    onClick={handleLogout}
                                    className="btn-secondary text-xs py-2 px-4 border border-rose-500/20 text-rose-400 hover:bg-rose-500/10 hover:text-rose-350"
                                >
                                    <LogOut size={14} />
                                    Sign Out
                                </button>
                            </div>
                        ) : (
                            <div className="flex gap-3">
                                <Link 
                                    to="/login" 
                                    onClick={() => setIsMobileOpen(false)}
                                    className="btn-secondary text-center text-xs py-2.5 flex-1 bg-transparent hover:bg-white/5 border border-slate-800"
                                >
                                    Login
                                </Link>
                                <Link 
                                    to="/register" 
                                    onClick={() => setIsMobileOpen(false)}
                                    className="btn-primary text-center text-xs py-2.5 flex-1"
                                >
                                    Register
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </header>
    );
};

export default Navbar;
