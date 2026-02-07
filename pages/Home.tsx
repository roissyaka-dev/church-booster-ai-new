
import React from 'react';
import { Link } from 'react-router-dom';
import HeroSlider from '../components/HeroSlider';
import AIChat from '../components/AIChat';
import { Megaphone, Palette, Globe, BookOpen, ChevronRight, Infinity, Share2, Clapperboard } from 'lucide-react';

const Home: React.FC = () => {
  const services = [
    { 
      id: 'boost', 
      title: 'Boost visibilité Réseaux sociaux', 
      icon: <Megaphone className="text-yellow-500" />, 
      path: '/boost',
      color: 'bg-yellow-50',
      image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=400'
    },
    { 
      id: 'design', 
      title: 'Création logo et affiche', 
      icon: <Palette className="text-yellow-500" />, 
      path: '/design',
      color: 'bg-orange-50',
      image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=400'
    },
    { 
      id: 'subscription', 
      title: 'Forfait mensuel Affiches illimités', 
      icon: <Infinity className="text-yellow-500" />, 
      path: '/subscription',
      color: 'bg-green-50',
      image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=400'
    },
    { 
      id: 'community', 
      title: 'Community Management & Gestion', 
      icon: <Share2 className="text-yellow-500" />, 
      path: '/community',
      color: 'bg-indigo-50',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=400'
    },
    { 
      id: 'media', 
      title: 'Spots Vidéo & Audio', 
      icon: <Clapperboard className="text-yellow-500" />, 
      path: '/media',
      color: 'bg-red-50',
      image: 'https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&q=80&w=400'
    },
    { 
      id: 'web', 
      title: 'Site web et App mobile', 
      icon: <Globe className="text-yellow-500" />, 
      path: '/web-app',
      color: 'bg-blue-50',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=400'
    },
    { 
      id: 'shop', 
      title: 'Produits digitaux et formations', 
      icon: <BookOpen className="text-yellow-500" />, 
      path: '/shop',
      color: 'bg-purple-50',
      image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=400'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-12">
      {/* Welcome & Slider */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">Bienvenue, Serviteur de Dieu 👋</h1>
            <p className="text-gray-500">Prêt à propulser votre ministère vers de nouveaux sommets ?</p>
          </div>
          <div className="text-sm font-medium text-yellow-600 bg-yellow-50 px-4 py-2 rounded-full border border-yellow-100 inline-block">
            Impact digital : +24% ce mois
          </div>
        </div>
        <HeroSlider />
      </section>

      {/* Services Grid */}
      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Nos Services de Puissance</h2>
          <span className="text-sm text-gray-400">{services.length} services disponibles</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s) => (
            <Link 
              key={s.id} 
              to={s.path}
              className={`${s.color} rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all group border border-transparent hover:border-yellow-200 flex flex-col h-full overflow-hidden`}
            >
              <div className="h-40 w-full overflow-hidden relative">
                <img 
                  src={s.image} 
                  alt={s.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                <div className="absolute -bottom-4 left-6 w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform border border-gray-100">
                  {s.icon}
                </div>
              </div>
              <div className="p-6 pt-8 flex-1 flex flex-col">
                <h3 className="font-bold text-gray-800 mb-4 flex-1 leading-snug">{s.title}</h3>
                <div className="flex items-center gap-2 text-yellow-600 font-semibold text-sm">
                  Réserver <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* AI Chat Section */}
      <section id="ai-chat-section" className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-black p-8 rounded-[2.5rem] text-white shadow-lg">
            <h2 className="text-2xl font-bold mb-4">Besoin d'un conseil ?</h2>
            <p className="text-gray-300 opacity-90 mb-6 leading-relaxed">
              Notre IA est disponible 24/7 pour répondre à vos questions sur la stratégie digitale de votre église.
            </p>
            <div className="bg-white/10 p-4 rounded-2xl border border-white/30 backdrop-blur-sm">
              <p className="text-xs font-medium uppercase tracking-wider mb-2 text-yellow-400">Exemple :</p>
              <p className="text-sm italic">"Comment augmenter l'engagement sur ma page Facebook pastorale ?"</p>
            </div>
          </div>
          
          <div className="bg-yellow-400 p-6 rounded-[2.5rem] border border-yellow-300 shadow-lg">
            <h4 className="font-bold mb-4 text-white">Promotions en cours</h4>
            <div className="space-y-4">
              <div className="flex gap-3 items-center p-3 bg-white rounded-2xl shadow-sm">
                <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center text-yellow-600 font-bold">-20%</div>
                <div>
                  <p className="text-xs font-bold text-gray-800">Pack Logo + Affiche</p>
                  <p className="text-[10px] text-gray-500">Valable jusqu'au dimanche</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="lg:col-span-2">
          <AIChat />
        </div>
      </section>
    </div>
  );
};

export default Home;
