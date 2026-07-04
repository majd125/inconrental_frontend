'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

export default function Header() {
    const { user, logout } = useAuth();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <header className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-xl border-b border-gray-200/30" style={{ boxShadow: '0 1px 30px rgba(139, 92, 246, 0.02)' }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <Link href="/" className="flex items-center gap-2.5 group">
                        <div className="bg-gradient-to-br from-brand-violet to-brand-cyan text-white p-1.5 rounded-lg flex items-center justify-center shadow-lg shadow-brand-violet/20 group-hover:shadow-brand-violet/40 group-hover:scale-105 group-hover:rotate-3 active:scale-95 transition-all duration-300">
                            <span className="material-symbols-outlined text-2xl">rocket_launch</span>
                        </div>
                        <h1 className="text-xl font-bold tracking-tight text-gray-900">
                            ICON<span className="font-black text-gradient-violet">RENTAL</span>
                        </h1>
                    </Link>
                    
                    <nav className="hidden md:flex items-center gap-8">
                        <Link className="text-sm font-semibold text-gray-600 hover:text-black hover:bg-black/[0.03] active:bg-black/[0.06] rounded-xl px-4 py-2 transition-all duration-300 ease-out" href="/catalog">Flotte</Link>
                        <Link className="text-sm font-semibold text-gray-600 hover:text-black hover:bg-black/[0.03] active:bg-black/[0.06] rounded-xl px-4 py-2 transition-all duration-300 ease-out" href="/transfers">Transferts</Link>
                        <Link className="text-sm font-semibold text-gray-600 hover:text-black hover:bg-black/[0.03] active:bg-black/[0.06] rounded-xl px-4 py-2 transition-all duration-300 ease-out" href="/excursions">Excursions</Link>
                        
                        {user?.is_admin && (
                            <div className="relative group py-2 ml-4">
                                <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-brand-violet to-brand-cyan text-white rounded-xl text-sm font-bold hover:shadow-lg hover:shadow-brand-violet/25 active:scale-95 shadow-sm transition-all duration-300">
                                    <span className="material-symbols-outlined text-[18px]">admin_panel_settings</span>
                                    Administration
                                    <span className="material-symbols-outlined text-[16px] group-hover:rotate-180 transition-transform duration-300">expand_more</span>
                                </button>
                                
                                <div className="absolute top-full right-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 ease-out transform translate-y-2 group-hover:translate-y-0 w-64 z-50">
                                    <div className="bg-white/95 backdrop-blur-xl border border-gray-200/50 rounded-2xl shadow-2xl flex flex-col overflow-hidden p-2 gap-1">
                                        <Link className="px-4 py-3 text-sm font-bold text-gray-700 hover:bg-black/[0.03] hover:text-black rounded-xl transition-all flex items-center gap-3" href="/admin">
                                            <div className="size-8 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
                                                <span className="material-symbols-outlined text-[18px]">dashboard</span>
                                            </div>
                                            Tableau de Bord
                                        </Link>
                                        <Link className="px-4 py-3 text-sm font-bold text-gray-700 hover:bg-black/[0.03] hover:text-black rounded-xl transition-all flex items-center gap-3" href="/admin/reservations">
                                            <div className="size-8 bg-purple-50 text-purple-600 rounded-lg flex items-center justify-center">
                                                <span className="material-symbols-outlined text-[18px]">list_alt</span>
                                            </div>
                                            Toutes les Réservations
                                        </Link>
                                        <div className="h-[1px] bg-gray-200/60 my-1 mx-2"></div>
                                        <Link className="px-4 py-3 text-sm font-bold text-gray-700 hover:bg-black/[0.03] hover:text-black rounded-xl transition-all flex items-center gap-3" href="/admin/vehicles">
                                            <div className="size-8 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center">
                                                <span className="material-symbols-outlined text-[18px]">directions_car</span>
                                            </div>
                                            Gestion de la Flotte
                                        </Link>
                                        <Link className="px-4 py-3 text-sm font-bold text-gray-700 hover:bg-black/[0.03] hover:text-black rounded-xl transition-all flex items-center gap-3" href="/admin/promotions">
                                            <div className="size-8 bg-orange-50 text-orange-600 rounded-lg flex items-center justify-center">
                                                <span className="material-symbols-outlined text-[18px]">sell</span>
                                            </div>
                                            Promotions & Offres
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        )}
                        {user && !user.is_admin && user.is_driver && (
                            <div className="flex gap-6">
                                <Link className="text-sm font-semibold text-gray-600 hover:text-black hover:bg-black/[0.03] active:bg-black/[0.06] rounded-xl px-4 py-2 transition-all duration-300 ease-out" href="/chauffeur/missions">
                                    Mes Missions
                                </Link>
                                <Link className="text-sm font-semibold text-blue-600 hover:text-blue-700 hover:bg-blue-50/50 rounded-xl px-4 py-2 transition-all duration-300 ease-out flex items-center gap-1.5" href="/chauffeur/maintenances">
                                    <span className="material-symbols-outlined text-[16px]">build</span> Mes Maintenances
                                </Link>
                            </div>
                        )}
                        {user && !user.is_admin && !user.is_driver && (
                            <Link className="text-sm font-semibold text-gray-600 hover:text-black hover:bg-black/[0.03] active:bg-black/[0.06] rounded-xl px-4 py-2 transition-all duration-300 ease-out flex items-center gap-1.5" href="/reservations">
                                <span className="material-symbols-outlined text-[18px]">calendar_month</span> Mes Réservations
                            </Link>
                        )}
                    </nav>
                    
                    <div className="flex items-center gap-4">
                        {user ? (
                            <div className="flex items-center gap-4">
                                <Link href="/profile" className="flex items-center gap-2 group">
                                    <div className="size-8 rounded-full bg-gray-100 flex items-center justify-center border border-gray-200 group-hover:border-black group-hover:bg-white transition-all duration-300">
                                        <span className="material-symbols-outlined text-sm group-hover:text-black transition-colors">person</span>
                                    </div>
                                    <span className="text-sm text-gray-600 group-hover:text-black transition-colors hidden sm:inline">
                                        Bonjour, <span className="text-black font-semibold">{user.name}</span>
                                    </span>
                                </Link>
                                <div className="h-4 w-[1px] bg-gray-200"></div>
                                <button
                                    onClick={logout}
                                    className="flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-black hover:bg-black/[0.03] active:bg-black/[0.06] px-2.5 py-1.5 rounded-lg transition-all duration-300 tracking-wide cursor-pointer"
                                >
                                    <span className="material-symbols-outlined text-sm">logout</span>
                                    <span className="hidden sm:inline">Déconnexion</span>
                                </button>
                            </div>
                        ) : (
                            <>
                                <button className="hidden sm:flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-brand-violet to-brand-cyan hover:shadow-lg hover:shadow-brand-violet/30 hover:scale-[1.02] active:scale-95 text-white rounded-xl font-bold transition-all duration-300 text-sm shadow-sm cursor-pointer">
                                    <span className="material-symbols-outlined text-[18px]">calendar_month</span>
                                    <span>Réserver</span>
                                </button>
                                <Link href="/login" className="size-9 rounded-full border border-gray-200 bg-gray-50 flex items-center justify-center hover:border-black hover:bg-white hover:text-black text-gray-500 transition-all duration-300">
                                    <span className="material-symbols-outlined text-sm">person</span>
                                </Link>
                            </>
                        )}
                        
                        {/* Mobile Menu Toggle Button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="md:hidden flex items-center justify-center size-9 rounded-full border border-gray-200 bg-gray-50 text-gray-600 hover:border-black hover:text-black transition-all duration-300 active:scale-95 cursor-pointer"
                            aria-label="Toggle menu"
                        >
                            <span className="material-symbols-outlined text-[20px] transition-transform duration-300">
                                {isMobileMenuOpen ? 'close' : 'menu'}
                            </span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation Drawer */}
            <div className={`md:hidden fixed inset-x-0 top-20 bg-white/95 backdrop-blur-2xl border-b border-gray-200/50 shadow-2xl transition-all duration-500 ease-in-out z-40 transform ${isMobileMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'}`}>
                <div className="px-6 py-8 flex flex-col gap-6 max-h-[calc(100vh-5rem)] overflow-y-auto">
                    <nav className="flex flex-col gap-4">
                        <Link onClick={() => setIsMobileMenuOpen(false)} className="text-base font-bold text-gray-800 hover:text-brand-violet hover:bg-black/[0.02] p-3 rounded-xl transition-all flex items-center justify-between" href="/catalog">
                            <span>Flotte</span>
                            <span className="material-symbols-outlined text-sm text-gray-400">chevron_right</span>
                        </Link>
                        <Link onClick={() => setIsMobileMenuOpen(false)} className="text-base font-bold text-gray-800 hover:text-brand-violet hover:bg-black/[0.02] p-3 rounded-xl transition-all flex items-center justify-between" href="/transfers">
                            <span>Transferts</span>
                            <span className="material-symbols-outlined text-sm text-gray-400">chevron_right</span>
                        </Link>
                        <Link onClick={() => setIsMobileMenuOpen(false)} className="text-base font-bold text-gray-800 hover:text-brand-violet hover:bg-black/[0.02] p-3 rounded-xl transition-all flex items-center justify-between" href="/excursions">
                            <span>Excursions</span>
                            <span className="material-symbols-outlined text-sm text-gray-400">chevron_right</span>
                        </Link>

                        {user?.is_admin && (
                            <>
                                <div className="h-[1px] bg-gray-100 my-2"></div>
                                <p className="text-xs font-semibold text-gray-400 px-3 uppercase tracking-wider">Administration</p>
                                <Link onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-bold text-gray-700 hover:text-brand-violet hover:bg-black/[0.02] px-4 py-3 rounded-xl transition-all flex items-center gap-3" href="/admin">
                                    <span className="material-symbols-outlined text-[18px] text-blue-600">dashboard</span>
                                    Tableau de Bord
                                </Link>
                                <Link onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-bold text-gray-700 hover:text-brand-violet hover:bg-black/[0.02] px-4 py-3 rounded-xl transition-all flex items-center gap-3" href="/admin/reservations">
                                    <span className="material-symbols-outlined text-[18px] text-purple-600">list_alt</span>
                                    Toutes les Réservations
                                </Link>
                                <Link onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-bold text-gray-700 hover:text-brand-violet hover:bg-black/[0.02] px-4 py-3 rounded-xl transition-all flex items-center gap-3" href="/admin/vehicles">
                                    <span className="material-symbols-outlined text-[18px] text-emerald-600">directions_car</span>
                                    Gestion de la Flotte
                                </Link>
                                <Link onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-bold text-gray-700 hover:text-brand-violet hover:bg-black/[0.02] px-4 py-3 rounded-xl transition-all flex items-center gap-3" href="/admin/promotions">
                                    <span className="material-symbols-outlined text-[18px] text-orange-600">sell</span>
                                    Promotions & Offres
                                </Link>
                            </>
                        )}

                        {user && !user.is_admin && user.is_driver && (
                            <>
                                <div className="h-[1px] bg-gray-100 my-2"></div>
                                <p className="text-xs font-semibold text-gray-400 px-3 uppercase tracking-wider">Chauffeur</p>
                                <Link onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-bold text-gray-700 hover:text-brand-violet hover:bg-black/[0.02] px-4 py-3 rounded-xl transition-all flex items-center gap-3" href="/chauffeur/missions">
                                    Mes Missions
                                </Link>
                                <Link onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-bold text-blue-600 hover:bg-blue-50/50 px-4 py-3 rounded-xl transition-all flex items-center gap-3" href="/chauffeur/maintenances">
                                    <span className="material-symbols-outlined text-[18px]">build</span> Mes Maintenances
                                </Link>
                            </>
                        )}

                        {user && !user.is_admin && !user.is_driver && (
                            <>
                                <div className="h-[1px] bg-gray-100 my-2"></div>
                                <Link onClick={() => setIsMobileMenuOpen(false)} className="text-sm font-bold text-gray-700 hover:text-brand-violet hover:bg-black/[0.02] px-4 py-3 rounded-xl transition-all flex items-center gap-3" href="/reservations">
                                    <span className="material-symbols-outlined text-[18px] text-brand-violet">calendar_month</span> Mes Réservations
                                </Link>
                            </>
                        )}
                    </nav>

                    {!user && (
                        <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-gray-100">
                            <button onClick={() => setIsMobileMenuOpen(false)} className="w-full flex items-center justify-center gap-2 px-5 py-3.5 bg-gradient-to-r from-brand-violet to-brand-cyan text-white rounded-2xl font-bold transition-all shadow-md active:scale-95 text-sm cursor-pointer">
                                <span className="material-symbols-outlined text-[18px]">calendar_month</span>
                                <span>Réserver maintenant</span>
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}

