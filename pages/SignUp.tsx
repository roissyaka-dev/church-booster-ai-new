import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, UserPlus, AlertCircle, Sparkles } from 'lucide-react';

const SignUp: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { signInWithGoogle } = useAuth();
    const navigate = useNavigate();

    const handleGoogleSignUp = async () => {
        try {
            setLoading(true);
            await signInWithGoogle();
            navigate('/home');
        } catch (err: any) {
            setError('Erreur lors de l\'inscription avec Google.');
        } finally {
            setLoading(false);
        }
    };

    const handleEmailSignUp = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('L\'inscription par email sera bientôt disponible. Utilisez Google pour le moment.');
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-[3rem] shadow-2xl border border-gray-100">
                <div className="text-center space-y-2">
                    <div className="mx-auto w-16 h-16 bg-yellow-400 rounded-2xl flex items-center justify-center font-black text-white text-2xl shadow-xl shadow-yellow-100">CB</div>
                    <h2 className="text-3xl font-black text-gray-900">Rejoignez-nous</h2>
                    <p className="text-gray-500 font-bold">Commencez l'aventure digitale de votre église</p>
                </div>

                {error && (
                    <div className="bg-red-50 text-red-600 p-4 rounded-2xl flex items-center gap-3 text-sm font-bold animate-in fade-in slide-in-from-top-2">
                        <AlertCircle size={18} />
                        {error}
                    </div>
                )}

                <div className="space-y-4">
                    <button
                        onClick={handleGoogleSignUp}
                        disabled={loading}
                        className="w-full flex items-center justify-center gap-3 bg-white border-2 border-gray-100 hover:border-yellow-400 text-gray-700 px-6 py-4 rounded-2xl font-black transition-all group active:scale-95"
                    >
                        <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-5 h-5" />
                        S'inscrire avec Google
                    </button>

                    <div className="relative py-4">
                        <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
                        <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-2 text-gray-400 font-bold tracking-widest">ou</span></div>
                    </div>

                    <form onSubmit={handleEmailSignUp} className="space-y-4">
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                type="email"
                                placeholder="Email professionnel"
                                className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-yellow-400 font-bold transition-all"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                type="password"
                                placeholder="Mot de passe sécurisé"
                                className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-yellow-400 font-bold transition-all"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-black text-white px-6 py-4 rounded-2xl font-black hover:bg-yellow-400 hover:text-black transition-all flex items-center justify-center gap-3 group active:scale-95"
                        >
                            Créer mon compte <UserPlus size={18} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>
                </div>

                <p className="text-center text-gray-500 font-bold text-sm pt-4">
                    Déjà un compte ?{' '}
                    <Link to="/login" className="text-yellow-500 hover:underline">Se connecter</Link>
                </p>
            </div>
        </div>
    );
};

export default SignUp;
