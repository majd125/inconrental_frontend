'use client';

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { authService } from '@/lib/auth';
import { useAuth } from '@/context/AuthContext';

function LoginContent() {
    const router = useRouter();
    const { login } = useAuth();
    const searchParams = useSearchParams();
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (searchParams.get('signup') === 'success') {
            setSuccess('Compte créé avec succès ! Veuillez vous connecter.');
        }
    }, [searchParams]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setSuccess(null);

        try {
            const data = await authService.login(formData);
            login(data.token, data.user);
            router.push('/');
        } catch (err: any) {
            setError(err.message || 'Email ou mot de passe invalide');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-brand-velvet relative flex flex-col justify-center items-center px-4 py-12 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-violet/20 via-brand-velvet to-brand-velvet"></div>
            <div className="max-w-md w-full space-y-8 bg-white/5 backdrop-blur-2xl p-10 rounded-3xl border border-white/10 shadow-2xl relative z-10">
                <div className="text-center">
                    <Link href="/" className="flex items-center justify-center gap-3 mb-8 group">
                        <div className="bg-gradient-to-br from-brand-violet to-brand-cyan text-white p-2 rounded-xl flex items-center justify-center shadow-lg shadow-brand-violet/20 group-hover:scale-105 transition-transform">
                            <span className="material-symbols-outlined text-3xl">rocket_launch</span>
                        </div>
                        <h1 className="text-2xl font-black tracking-tighter text-white">ICON<span className="text-gradient-violet">RENTAL</span></h1>
                    </Link>
                    <h2 className="text-3xl font-black text-white tracking-tight">Bon Retour</h2>
                    <p className="mt-2 text-sm text-gray-400 font-medium">Accédez à votre tableau de bord exclusif</p>
                </div>

                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    {error && (
                        <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-lg text-sm">
                            {error}
                        </div>
                    )}
                    {success && (
                        <div className="bg-green-500/10 border border-green-500/20 text-green-400 p-3 rounded-lg text-sm">
                            {success}
                        </div>
                    )}

                    <div className="space-y-5">
                        <div className="space-y-2">
                            <label className="text-[11px] font-bold text-gray-300 uppercase tracking-widest ml-1">Adresse Email</label>
                            <input
                                type="email"
                                required
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 h-12 text-white font-bold focus:ring-1 focus:ring-brand-violet focus:border-brand-violet outline-none transition-all placeholder:text-gray-500 shadow-sm input-focus-glow"
                                placeholder="john@example.com"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[11px] font-bold text-gray-300 uppercase tracking-widest ml-1">Mot de passe</label>
                            <input
                                type="password"
                                required
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 h-12 text-white font-bold focus:ring-1 focus:ring-brand-violet focus:border-brand-violet outline-none transition-all placeholder:text-gray-500 shadow-sm input-focus-glow"
                                placeholder="••••••••"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <input
                                id="remember-me"
                                name="remember-me"
                                type="checkbox"
                                className="h-4 w-4 text-brand-violet focus:ring-brand-violet border-white/10 rounded bg-white/5"
                            />
                            <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-400">
                                Se souvenir de moi
                            </label>
                        </div>

                        <div className="text-sm">
                            <a href="#" className="font-bold text-brand-violet hover:text-brand-violet-light transition-colors">
                                Mot de passe oublié ?
                            </a>
                        </div>
                    </div>

                    <div>
                    <div>
                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full h-14 bg-gradient-to-r from-brand-violet to-brand-cyan hover:shadow-lg hover:shadow-brand-violet/25 text-white font-black text-xs uppercase tracking-[0.2em] rounded-2xl transition-all flex items-center justify-center gap-3 group active:scale-95 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                        >
                            {loading ? (
                                <>
                                    <span className="animate-spin h-5 w-5 border-2 border-white/30 border-t-white rounded-full"></span>
                                    <span>Vérification...</span>
                                </>
                            ) : (
                                <>
                                    <span>Se Connecter</span>
                                    <span className="material-symbols-outlined text-[20px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
                                </>
                            )}
                        </button>
                    </div>
                    </div>

                    <div className="text-center text-sm">
                        <span className="text-gray-400">Vous n'avez pas de compte ? </span>
                        <Link href="/signup" className="text-brand-violet font-bold hover:text-brand-violet-light transition-colors">
                            S'inscrire
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default function Login() {
    return (
        <Suspense fallback={
            <div className="min-h-screen bg-brand-velvet flex items-center justify-center">
                <div className="animate-spin h-8 w-8 border-4 border-brand-violet border-t-transparent rounded-full"></div>
            </div>
        }>
            <LoginContent />
        </Suspense>
    );
}
