import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-brand-velvet py-20 border-t border-gray-800/40 relative overflow-hidden">
            {/* Subtle background ambient mesh */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-brand-violet/5 rounded-full blur-3xl pointer-events-none"></div>
            
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 justify-items-start relative z-10">
                <div className="space-y-6">
                    <div className="flex items-center gap-2.5">
                        <div className="bg-gradient-to-br from-brand-violet to-brand-cyan text-white p-1.5 rounded-lg flex items-center justify-center shadow-lg shadow-brand-violet/20">
                            <span className="material-symbols-outlined text-xl">rocket_launch</span>
                        </div>
                        <h1 className="text-lg font-bold tracking-tight text-white">ICON<span className="font-black text-gradient-violet">RENTAL</span></h1>
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
                        La référence en matière de mobilité de luxe dans le monde entier. Découvrez le summum de l'excellence automobile et du service.
                    </p>
                    <div className="flex gap-4">
                        <Link className="size-10 rounded-full bg-white/5 border border-white/10 text-gray-400 flex items-center justify-center hover:border-brand-violet/50 hover:text-brand-violet-light hover:bg-brand-violet/10 hover:scale-105 active:scale-95 transition-all duration-300 shadow-sm" href="#">
                            <span className="material-symbols-outlined text-sm">public</span>
                        </Link>
                        <Link className="size-10 rounded-full bg-white/5 border border-white/10 text-gray-400 flex items-center justify-center hover:border-brand-cyan/50 hover:text-brand-cyan-light hover:bg-brand-cyan/10 hover:scale-105 active:scale-95 transition-all duration-300 shadow-sm" href="#">
                            <span className="material-symbols-outlined text-sm">alternate_email</span>
                        </Link>
                        <Link className="size-10 rounded-full bg-white/5 border border-white/10 text-gray-400 flex items-center justify-center hover:border-brand-violet/50 hover:text-brand-violet-light hover:bg-brand-violet/10 hover:scale-105 active:scale-95 transition-all duration-300 shadow-sm" href="#">
                            <span className="material-symbols-outlined text-sm">phone_iphone</span>
                        </Link>
                    </div>
                </div>
                
                <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-white/95 mb-6">Explorer</h4>
                    <ul className="space-y-4 text-gray-400 text-sm font-medium">
                        <li>
                            <Link className="inline-flex items-center hover:text-white transition-all duration-300 ease-out transform hover:translate-x-1" href="/catalog">
                                Notre Flotte
                            </Link>
                        </li>
                        <li>
                            <Link className="inline-flex items-center hover:text-white transition-all duration-300 ease-out transform hover:translate-x-1" href="/transfers">
                                Transferts VIP
                            </Link>
                        </li>
                        <li>
                            <Link className="inline-flex items-center hover:text-white transition-all duration-300 ease-out transform hover:translate-x-1" href="/excursions">
                                Excursions de Luxe
                            </Link>
                        </li>
                    </ul>
                </div>
                
                <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-white/95 mb-6">Entreprise</h4>
                    <ul className="space-y-4 text-gray-400 text-sm font-medium">
                        <li>
                            <Link className="inline-flex items-center hover:text-white transition-all duration-300 ease-out transform hover:translate-x-1" href="#">
                                À Propos
                            </Link>
                        </li>
                        <li>
                            <Link className="inline-flex items-center hover:text-white transition-all duration-300 ease-out transform hover:translate-x-1" href="#">
                                Politique de Confidentialité
                            </Link>
                        </li>
                        <li>
                            <Link className="inline-flex items-center hover:text-white transition-all duration-300 ease-out transform hover:translate-x-1" href="#">
                                Conditions d'Utilisation
                            </Link>
                        </li>
                        <li>
                            <Link className="inline-flex items-center hover:text-white transition-all duration-300 ease-out transform hover:translate-x-1" href="#">
                                Contact
                            </Link>
                        </li>
                    </ul>
                </div>
                
                <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-white/95 mb-6">Emplacement & Contact</h4>
                    <div className="space-y-4">
                        <div className="flex items-start gap-3 text-sm text-gray-400 leading-relaxed">
                            <span className="material-symbols-outlined text-brand-violet-light text-lg">location_on</span>
                            <span>Imm. Sadok Bacha Avenue hédi Ouali <br />Hammamet, 8050, Tunisie</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-gray-400">
                            <span className="material-symbols-outlined text-brand-violet-light text-lg">alternate_email</span>
                            <a href="mailto:iconrental123@gmail.com" className="hover:text-brand-violet-light hover:underline transition-all duration-300">
                                iconrental123@gmail.com
                            </a>
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-gray-800/40 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500 text-center md:text-left relative z-10">
                <p>© 2024 ICON RENTAL. Tous droits réservés.</p>
                <div className="flex gap-6 font-medium">
                    <Link className="hover:text-white transition-colors duration-300" href="#">Paramètres des cookies</Link>
                    <Link className="hover:text-white transition-colors duration-300" href="#">Mentions légales</Link>
                </div>
            </div>
        </footer>
    );
}

