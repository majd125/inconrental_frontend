'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const LOCATIONS = [
  "Aéroport international de Tunis-Carthage (TUN)",
  "Aéroport international de Djerba-Zarzis (DJE)",
  "Aéroport international d'Enfidha-Hammamet (NBE)",
  "Aéroport international de Monastir Habib-Bourguiba (MIR)",
  "Notre bureau local à Hammamet Nabeul",
  "Autre emplacement"
];

export default function Home() {
  const router = useRouter();
  const [searchData, setSearchData] = useState({
    lieu_depart: LOCATIONS[0],
    lieu_depart_autre: '',
    lieu_arrivee: LOCATIONS[0],
    lieu_arrivee_autre: '',
    date_debut: '',
    date_fin: '',
    nb_sieges_bebe: 0
  });

  const [activeDropdown, setActiveDropdown] = useState<'depart' | 'arrivee' | null>(null);

  const LocationDropdown = ({
    value,
    onChange,
    label,
    icon,
    isOpen,
    onToggle
  }: {
    value: string,
    onChange: (val: string) => void,
    label: string,
    icon: string,
    isOpen: boolean,
    onToggle: () => void
  }) => (
    <div className="relative group">
      <label className="text-[11px] font-black text-gray-900 uppercase tracking-widest ml-1 mb-2 block">{label}</label>
      <div
        onClick={onToggle}
        className={`w-full bg-white border ${isOpen ? 'border-black ring-1 ring-black' : 'border-gray-200'} rounded-xl py-2 pl-11 pr-10 text-gray-900 text-sm font-bold shadow-sm cursor-pointer transition-all flex items-center h-[46px]`}
      >
        <span className="material-symbols-outlined absolute left-4 text-gray-400 group-hover:text-black transition-colors text-[20px]">{icon}</span>
        <span className="truncate">{value}</span>
        <span className={`material-symbols-outlined absolute right-4 text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-black' : ''}`}>expand_more</span>
      </div>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-20" onClick={() => onToggle()}></div>
          <div className="absolute top-[calc(100%+8px)] left-0 w-full bg-white border border-gray-200 rounded-2xl shadow-2xl z-30 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="max-h-60 overflow-y-auto custom-scrollbar p-1.5 pr-3 space-y-1">
              {LOCATIONS.map((loc) => (
                <div
                  key={loc}
                  onClick={() => {
                    onChange(loc);
                    onToggle();
                  }}
                  className={`px-3 py-2 rounded-lg text-[13px] font-bold transition-all cursor-pointer flex items-center justify-between ${value === loc ? 'bg-gray-100 text-black' : 'hover:bg-gray-50 text-gray-900'}`}
                >
                  <span className="truncate pr-4">{loc}</span>
                  {value === loc && <span className="material-symbols-outlined text-sm">check_circle</span>}
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    const finalPickup = searchData.lieu_depart === "Autre emplacement"
      ? searchData.lieu_depart_autre
      : searchData.lieu_depart;

    const finalReturn = searchData.lieu_arrivee === "Autre emplacement"
      ? searchData.lieu_arrivee_autre
      : searchData.lieu_arrivee;

    const query = new URLSearchParams({
      pickup: finalPickup,
      return_loc: finalReturn,
      start: searchData.date_debut,
      end: searchData.date_fin,
      baby_seats: searchData.nb_sieges_bebe.toString()
    }).toString();
    router.push(`/catalog?${query}`);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 w-full overflow-hidden bg-brand-velvet border-b border-gray-800">
        <div className="absolute inset-0 bg-gradient-to-tr from-brand-violet/20 via-brand-velvet/40 to-brand-cyan/20 animate-gradient"></div>
        <div className="relative max-w-7xl mx-auto px-4 flex flex-col items-center justify-center text-center z-10">
          <div className="max-w-3xl space-y-8">
            <span className="inline-block py-1.5 px-3 bg-white/10 text-brand-violet-light rounded-lg text-xs font-semibold tracking-wide border border-brand-violet/20 backdrop-blur-md">Expérience de Mobilité Premium</span>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-[1.1]">
              La nouvelle référence en matière de <span className="text-gradient-violet">voyage de luxe.</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Des performances inégalées alliées à une élégance absolue. Accédez à la flotte la plus exclusive du monde grâce à une réservation moderne et fluide.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-6">
              <Link href="/catalog" className="px-8 py-4 bg-gradient-to-r from-brand-violet to-brand-cyan text-white font-medium rounded-xl flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-brand-violet/25 transition-all shadow-sm active:scale-95 group">
                Voir la Collection <span className="material-symbols-outlined text-[20px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </Link>
              <button className="px-8 py-4 bg-white/5 text-white font-medium rounded-xl border border-white/10 hover:border-brand-violet/50 hover:bg-white/10 transition-all shadow-sm active:scale-95">
                Notre Héritage
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Module */}
      <section className="relative -mt-20 z-20 max-w-6xl mx-auto px-4">
        <div className="bg-white/95 backdrop-blur-2xl border-2 border-white/50 rounded-3xl distinguished-form-shadow overflow-hidden">
          <div className="flex border-b border-gray-100 bg-gray-50/50">
            <button className="flex-1 py-5 flex items-center justify-center gap-2 bg-white/80 backdrop-blur border-t-4 border-brand-violet text-brand-violet font-black text-xs uppercase tracking-[0.2em] shadow-sm">
              <span className="material-symbols-outlined text-[20px]">directions_car</span> Location
            </button>
            <Link href="/transfers" className="flex-1 py-5 flex items-center justify-center gap-2 text-gray-400 hover:text-brand-violet transition-all text-xs font-black uppercase tracking-[0.2em] border-t-4 border-transparent hover:bg-white/50">
              <span className="material-symbols-outlined text-[20px]">local_taxi</span> Transfert
            </Link>
            <Link href="/excursions" className="flex-1 py-5 flex items-center justify-center gap-2 text-gray-400 hover:text-brand-violet transition-all text-xs font-black uppercase tracking-[0.2em] border-t-4 border-transparent hover:bg-white/50">
              <span className="material-symbols-outlined text-[20px]">map</span> Excursion
            </Link>
          </div>

          <form onSubmit={handleSearch} className="p-10 bg-gradient-to-b from-white/90 to-gray-50/80 backdrop-blur-xl">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Pick-up Location */}
              <div className="space-y-3">
                <LocationDropdown
                  label="Lieu de Prise en Charge"
                  icon="location_on"
                  value={searchData.lieu_depart}
                  isOpen={activeDropdown === 'depart'}
                  onToggle={() => setActiveDropdown(activeDropdown === 'depart' ? null : 'depart')}
                  onChange={(val) => setSearchData({ ...searchData, lieu_depart: val })}
                />
                {searchData.lieu_depart === "Autre emplacement" && (
                  <input
                    required
                    type="text"
                    placeholder="Spécifiez le lieu de prise en charge"
                    className="w-full bg-white border border-gray-200 rounded-xl py-2 px-4 text-gray-900 text-sm focus:ring-1 focus:ring-brand-violet focus:border-brand-violet outline-none transition-all placeholder:text-gray-400 shadow-sm font-bold h-[46px] input-focus-glow"
                    value={searchData.lieu_depart_autre}
                    onChange={(e) => setSearchData({ ...searchData, lieu_depart_autre: e.target.value })}
                  />
                )}
              </div>

              {/* Return Location */}
              <div className="space-y-3">
                <LocationDropdown
                  label="Lieu de Restitution"
                  icon="near_me"
                  value={searchData.lieu_arrivee}
                  isOpen={activeDropdown === 'arrivee'}
                  onToggle={() => setActiveDropdown(activeDropdown === 'arrivee' ? null : 'arrivee')}
                  onChange={(val) => setSearchData({ ...searchData, lieu_arrivee: val })}
                />
                {searchData.lieu_arrivee === "Autre emplacement" && (
                  <input
                    required
                    type="text"
                    placeholder="Spécifiez le lieu de restitution"
                    className="w-full bg-white border border-gray-200 rounded-xl py-3.5 px-4 text-gray-900 text-sm focus:ring-1 focus:ring-brand-violet focus:border-brand-violet outline-none transition-all placeholder:text-gray-400 shadow-sm font-bold input-focus-glow"
                    value={searchData.lieu_arrivee_autre}
                    onChange={(e) => setSearchData({ ...searchData, lieu_arrivee_autre: e.target.value })}
                  />
                )}
              </div>

              {/* Pick-up Date & Time */}
              <div className="space-y-3">
                <label className="text-[11px] font-black text-gray-900 uppercase tracking-widest ml-1 mb-2 block">Date & Heure de Prise en Charge</label>
                <div className="relative group text-[#ffffff00]">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-black transition-colors text-[20px] z-10 pointer-events-none">calendar_today</span>
                  <input
                    required
                    type="datetime-local"
                    value={searchData.date_debut}
                    onChange={(e) => setSearchData({ ...searchData, date_debut: e.target.value })}
                    className="w-full bg-white border border-gray-200 rounded-xl py-2 pl-11 pr-4 text-gray-900 text-sm font-bold focus:ring-1 focus:ring-black focus:border-black outline-none transition-all shadow-sm cursor-pointer h-[46px]"
                  />
                </div>
              </div>

              {/* Return Date & Time */}
              <div className="space-y-3">
                <label className="text-[11px] font-black text-gray-900 uppercase tracking-widest ml-1 mb-2 block">Date & Heure de Restitution</label>
                <div className="relative group text-[#ffffff00]">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-black transition-colors text-[20px] z-10 pointer-events-none">event_repeat</span>
                  <input
                    required
                    type="datetime-local"
                    value={searchData.date_fin}
                    onChange={(e) => setSearchData({ ...searchData, date_fin: e.target.value })}
                    className="w-full bg-white border border-gray-200 rounded-xl py-2 pl-11 pr-4 text-gray-900 text-sm font-bold focus:ring-1 focus:ring-black focus:border-black outline-none transition-all shadow-sm cursor-pointer h-[46px]"
                  />
                </div>
              </div>

              {/* Baby Seats */}
            </div>

            <div className="mt-10 flex flex-col lg:flex-row justify-between items-center gap-10 pt-10 border-t border-gray-100">
              <div className="flex gap-8">
                <div className="flex items-center gap-3 text-gray-900 text-[11px] font-black uppercase tracking-[0.2em]">
                  <span className="material-symbols-outlined text-black text-[20px]">verified</span>
                  <span>Annulation Gratuite</span>
                </div>
                <div className="flex items-center gap-3 text-gray-900 text-[11px] font-black uppercase tracking-[0.2em]">
                  <span className="material-symbols-outlined text-black text-[20px]">payments</span>
                  <span>Paiement à l'Arrivée</span>
                </div>
              </div>
              <div className="flex flex-col md:flex-row items-center gap-8 w-full lg:w-auto">
                <div className="flex flex-col items-center w-full sm:w-auto">
                  <span className="text-[11px] font-black text-black uppercase tracking-widest mb-3 bg-black/5 px-3 py-1 rounded-full">Préférence pour Sièges Bébé</span>
                  <div className="flex items-center gap-5 p-1 bg-white border border-gray-200 rounded-2xl shadow-inner">
                    <button
                      type="button"
                      onClick={() => setSearchData({ ...searchData, nb_sieges_bebe: Math.max(0, searchData.nb_sieges_bebe - 1) })}
                      className="size-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center hover:bg-black hover:text-white text-gray-900 transition-all shadow-sm active:scale-90"
                    >
                      <span className="material-symbols-outlined text-lg">remove</span>
                    </button>
                    <div className="flex flex-col items-center min-w-20">
                      <span className="text-[10px] text-gray-400 font-black uppercase">Quantité</span>
                      <span className="text-gray-900 text-lg font-black">{searchData.nb_sieges_bebe}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSearchData({ ...searchData, nb_sieges_bebe: searchData.nb_sieges_bebe + 1 })}
                      className="size-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center hover:bg-black hover:text-white text-gray-900 transition-all shadow-sm active:scale-90"
                    >
                      <span className="material-symbols-outlined text-lg">add</span>
                    </button>
                  </div>
                </div>
                <button type="submit" className="w-full lg:w-[280px] h-[64px] bg-gradient-to-r from-brand-violet to-brand-cyan hover:shadow-lg hover:shadow-brand-violet/25 text-white font-black text-xs uppercase tracking-[0.3em] rounded-2xl transition-all flex items-center justify-center gap-4 group active:scale-95">
                  VOIR LA FLOTTE
                  <span className="material-symbols-outlined text-[20px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* Featured Vehicles */}
      <section className="py-24 max-w-7xl mx-auto px-4 mt-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="space-y-3">
            <h3 className="text-brand-violet font-bold text-sm uppercase tracking-widest">Flotte Exquise</h3>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-gray-900">Véhicules en Vedette</h2>
          </div>
          <div className="flex gap-3">
            <button className="size-12 rounded-full border border-gray-200 flex items-center justify-center hover:border-brand-violet hover:text-brand-violet transition-all shadow-sm active:scale-95">
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button className="size-12 rounded-full border border-gray-200 flex items-center justify-center hover:border-brand-violet hover:text-brand-violet transition-all shadow-sm active:scale-95">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Vehicle Card 1: Clio 5 */}
          <div className="group bg-white border border-gray-100 rounded-3xl overflow-hidden premium-hover relative car-card">
            <div className="relative h-64 overflow-hidden bg-gray-50">
              <img alt="Clio 5" className="w-full h-full object-cover car-image" src="/renault-clio5.jpg" />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md text-gray-900 px-4 py-2 rounded-xl text-sm font-black shadow-lg">40 TND<span className="text-gray-500 font-bold text-[10px] ml-1">/JOUR</span></div>
            </div>
            <div className="p-8 space-y-6">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-2xl font-black tracking-tight text-gray-900">Renault Clio 5</h4>
                  <p className="text-gray-500 text-xs font-medium mt-1">Économie Moderne</p>
                </div>
              </div>
              <div className="flex justify-between text-[11px] font-bold text-gray-500 border-y border-gray-100 py-4 uppercase tracking-widest">
                <span className="flex items-center gap-2"><span className="material-symbols-outlined text-[18px] text-brand-violet-light">speed</span> 180 km/h</span>
                <span className="flex items-center gap-2"><span className="material-symbols-outlined text-[18px] text-brand-violet-light">bolt</span> 100 CH</span>
                <span className="flex items-center gap-2"><span className="material-symbols-outlined text-[18px] text-brand-violet-light">settings</span> Manuelle</span>
              </div>
              <Link href="/catalog" className="block w-full py-3.5 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 font-bold text-sm text-center group-hover:bg-gradient-to-r group-hover:from-brand-violet group-hover:to-brand-cyan group-hover:text-white group-hover:border-transparent transition-all shadow-sm">Sélectionner le Véhicule</Link>
            </div>
          </div>

          {/* Vehicle Card 2: Seat Leon */}
          <div className="group bg-white border border-gray-100 rounded-3xl overflow-hidden premium-hover relative car-card">
            <div className="relative h-64 overflow-hidden bg-gray-50">
              <img alt="Seat Leon" className="w-full h-full object-cover car-image" src="/seat-leon.jpg" />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md text-gray-900 px-4 py-2 rounded-xl text-sm font-black shadow-lg">60 TND<span className="text-gray-500 font-bold text-[10px] ml-1">/JOUR</span></div>
            </div>
            <div className="p-8 space-y-6">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-xl font-bold tracking-tight text-gray-900">Seat Leon</h4>
                  <p className="text-gray-500 text-xs font-medium mt-1">Sport Dynamique</p>
                </div>
              </div>
              <div className="flex justify-between text-[11px] font-bold text-gray-500 border-y border-gray-100 py-4 uppercase tracking-widest">
                <span className="flex items-center gap-2"><span className="material-symbols-outlined text-[18px] text-brand-violet-light">speed</span> 210 km/h</span>
                <span className="flex items-center gap-2"><span className="material-symbols-outlined text-[18px] text-brand-violet-light">bolt</span> 150 CH</span>
                <span className="flex items-center gap-2"><span className="material-symbols-outlined text-[18px] text-brand-violet-light">settings</span> Manuelle</span>
              </div>
              <Link href="/catalog" className="block w-full py-3.5 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 font-bold text-sm text-center group-hover:bg-gradient-to-r group-hover:from-brand-violet group-hover:to-brand-cyan group-hover:text-white group-hover:border-transparent transition-all shadow-sm">Sélectionner le Véhicule</Link>
            </div>
          </div>

          {/* Vehicle Card 3: VW Golf */}
          <div className="group bg-white border border-gray-100 rounded-3xl overflow-hidden premium-hover relative car-card">
            <div className="relative h-64 overflow-hidden bg-gray-50">
              <img alt="VW Golf" className="w-full h-full object-cover car-image" src="/golf-gti.jpg" />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md text-gray-900 px-4 py-2 rounded-xl text-sm font-black shadow-lg">55 TND<span className="text-gray-500 font-bold text-[10px] ml-1">/JOUR</span></div>
            </div>
            <div className="p-8 space-y-6">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-xl font-bold tracking-tight text-gray-900">Volkswagen Golf</h4>
                  <p className="text-gray-500 text-xs font-medium mt-1">Fiabilité Allemande</p>
                </div>
              </div>
              <div className="flex justify-between text-[11px] font-bold text-gray-500 border-y border-gray-100 py-4 uppercase tracking-widest">
                <span className="flex items-center gap-2"><span className="material-symbols-outlined text-[18px] text-brand-violet-light">speed</span> 200 km/h</span>
                <span className="flex items-center gap-2"><span className="material-symbols-outlined text-[18px] text-brand-violet-light">bolt</span> 130 CH</span>
                <span className="flex items-center gap-2"><span className="material-symbols-outlined text-[18px] text-brand-violet-light">settings</span> Auto</span>
              </div>
              <Link href="/catalog" className="block w-full py-3.5 rounded-xl bg-gray-50 border border-gray-200 text-gray-900 font-bold text-sm text-center group-hover:bg-gradient-to-r group-hover:from-brand-violet group-hover:to-brand-cyan group-hover:text-white group-hover:border-transparent transition-all shadow-sm">Sélectionner le Véhicule</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Experience Section */}
      <section className="py-32 bg-brand-velvet text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-violet/20 via-brand-velvet to-brand-velvet"></div>
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
          <div className="space-y-10">
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter leading-tight">Sublimer Chaque <br /><span className="text-gradient-violet">Kilomètre Parcouru</span></h2>
            <p className="text-gray-400 text-lg leading-relaxed max-w-lg">
              Au-delà des simples locations, nous proposons des expériences de voyage sur mesure. Des transferts aéroport VIP aux excursions guidées en autocars de luxe, notre engagement envers l'excellence reste inégalé.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="flex gap-4 group">
                <span className="material-symbols-outlined text-3xl text-brand-violet-light group-hover:scale-110 transition-transform">verified_user</span>
                <div className="space-y-1">
                  <h5 className="font-bold text-sm">Entièrement Assuré</h5>
                  <p className="text-sm text-gray-400 leading-relaxed">Tranquillité d'esprit totale avec une couverture premium.</p>
                </div>
              </div>
              <div className="flex gap-4 group">
                <span className="material-symbols-outlined text-3xl text-brand-cyan-light group-hover:scale-110 transition-transform">support_agent</span>
                <div className="space-y-1">
                  <h5 className="font-bold text-sm">Conciergerie 24/7</h5>
                  <p className="text-sm text-gray-400 leading-relaxed">Assistant personnel pour l'intégralité de votre voyage.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative flex items-center justify-center lg:justify-end">
            <div className="absolute inset-0 bg-brand-violet/20 blur-[100px] rounded-full"></div>
            <div className="aspect-video w-full max-w-xl rounded-3xl overflow-hidden shadow-2xl border border-white/10 relative z-10 premium-hover">
              <img alt="Image" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC2EKq_3sxvA89Z1nkP9L-mHXo945qBuhvASGmKNCHP-WM7dsoa7rN9lf7UssdcMW_bFHqs_Uz7u9UiYYVGQJOmiiAylVAncjM7bVe2NPBODL-SRgQrzqEjF68qdhX100iTstqGuTkZZo1vlJHjqdSHnq77UGmTYQFkppIaq4ISziC66K-lJkI0ZQqDSX4Hrbj6XXATZhjA44cBN2t56JoTscTWEYAqDSOIwpRoqgXeVIrNkiJLERZFJc9z3v2JbpwBjXeNUYy9VEH1" />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 max-w-7xl mx-auto px-4">
        <div className="text-center space-y-4 mb-20">
          <h3 className="text-brand-violet font-bold text-sm uppercase tracking-widest">Histoires de Clients</h3>
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-gray-900">Ce Que Disent Nos Clients</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-3xl bg-white border border-gray-100 relative group hover:shadow-xl transition-all duration-300 premium-hover">
            <div className="space-y-6">
              <div className="flex text-brand-gold">
                <span className="material-symbols-outlined text-[18px]">star</span><span className="material-symbols-outlined text-[18px]">star</span><span className="material-symbols-outlined text-[18px]">star</span><span className="material-symbols-outlined text-[18px]">star</span><span className="material-symbols-outlined text-[18px]">star</span>
              </div>
              <p className="text-gray-600 text-[15px] leading-relaxed">
                "La voiture était dans un état impeccable. La livraison à mon hôtel a été ponctuelle et le personnel incroyablement professionnel. Une expérience véritablement 5 étoiles."
              </p>
              <div className="flex items-center gap-4 pt-6 mt-6 border-t border-gray-100">
                <div className="size-12 rounded-full overflow-hidden bg-gray-100 bg-cover bg-center border border-gray-200" style={{ backgroundImage: "url('https://randomuser.me/api/portraits/men/32.jpg')" }}></div>
                <div>
                  <p className="font-bold tracking-tight text-sm text-gray-900">Julian Vercetti</p>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mt-0.5">Entrepreneur</p>
                </div>
              </div>
            </div>
          </div>
          <div className="p-8 rounded-3xl bg-gradient-to-br from-gray-50 to-white border border-brand-violet/10 relative shadow-lg shadow-brand-violet/5 z-10 scale-[1.02] premium-hover">
            <div className="space-y-6">
              <div className="flex text-brand-gold">
                <span className="material-symbols-outlined text-[18px]">star</span><span className="material-symbols-outlined text-[18px]">star</span><span className="material-symbols-outlined text-[18px]">star</span><span className="material-symbols-outlined text-[18px]">star</span><span className="material-symbols-outlined text-[18px]">star</span>
              </div>
              <p className="text-gray-800 font-medium text-[15px] leading-relaxed">
                "ICONRENTAL a transformé notre voyage d'anniversaire. Le service d'excursion avec un chauffeur privé nous a permis de profiter des vues côtières sans aucun stress."
              </p>
              <div className="flex items-center gap-4 pt-6 mt-6 border-t border-brand-violet/10">
                <div className="size-12 rounded-full overflow-hidden bg-gray-100 bg-cover bg-center border border-brand-violet/20" style={{ backgroundImage: "url('https://randomuser.me/api/portraits/women/44.jpg')" }}></div>
                <div>
                  <p className="font-bold tracking-tight text-sm text-gray-900">Elena Rodriguez</p>
                  <p className="text-xs text-brand-violet-light font-bold uppercase tracking-widest mt-0.5">Lifestyle Artist</p>
                </div>
              </div>
            </div>
          </div>
          <div className="p-8 rounded-3xl bg-white border border-gray-100 relative group hover:shadow-xl transition-all duration-300 premium-hover">
            <div className="space-y-6">
              <div className="flex text-brand-gold">
                <span className="material-symbols-outlined text-[18px]">star</span><span className="material-symbols-outlined text-[18px]">star</span><span className="material-symbols-outlined text-[18px]">star</span><span className="material-symbols-outlined text-[18px]">star</span><span className="material-symbols-outlined text-[18px]">star</span>
              </div>
              <p className="text-gray-600 text-[15px] leading-relaxed">
                "En tant que voyageur d'affaires, la fiabilité est essentielle. Leur service de transfert est toujours à l'heure, les voitures sont impeccables et les chauffeurs sont discrets."
              </p>
              <div className="flex items-center gap-4 pt-6 mt-6 border-t border-gray-100">
                <div className="size-12 rounded-full overflow-hidden bg-gray-100 bg-cover bg-center border border-gray-200" style={{ backgroundImage: "url('https://randomuser.me/api/portraits/men/86.jpg')" }}></div>
                <div>
                  <p className="font-bold tracking-tight text-sm text-gray-900">Marcus Sterling</p>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mt-0.5">CEO, Sterling Tech</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-32 bg-white relative">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-50/50 to-white pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-4 text-center space-y-8 relative z-10">
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-gray-900">Rejoignez le Cercle Privé</h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">Abonnez-vous pour obtenir un accès anticipé aux nouveaux ajouts de la flotte et aux événements exclusifs réservés aux membres.</p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto pt-6">
            <input className="flex-1 bg-white border border-gray-200 rounded-2xl px-6 py-4 focus:ring-1 focus:ring-brand-violet focus:border-brand-violet outline-none text-gray-900 font-bold transition-all shadow-sm input-focus-glow" placeholder="Votre Adresse Email" type="email" />
            <button className="bg-gradient-to-r from-brand-violet to-brand-cyan hover:shadow-lg hover:shadow-brand-violet/25 text-white font-black uppercase tracking-widest text-xs px-8 py-4 rounded-2xl transition-all shadow-sm active:scale-95">S'abonner</button>
          </form>
        </div>
      </section>
    </div>
  );
}
