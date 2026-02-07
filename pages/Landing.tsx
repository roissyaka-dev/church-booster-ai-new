
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, Megaphone, Palette, Globe, BookOpen, 
  CheckCircle2, Infinity, Share2, Clapperboard, 
  ArrowRight, Play, Zap, ShieldCheck, Heart, Check,
  Target, BarChart3, Rocket, X, Maximize2
} from 'lucide-react';
import LogoPortfolioSlider from '../components/LogoPortfolioSlider';
import { PORTFOLIO_IMAGES } from '../constants';

const Landing: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="bg-white min-h-screen selection:bg-yellow-200">
      {/* Header */}
      <header className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-[100] border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 h-20 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center font-black text-white shadow-lg shadow-yellow-200">CB</div>
            <span className="font-black text-2xl tracking-tighter text-black">Church Booster <span className="text-yellow-500">AI</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-sm font-bold text-gray-500 hover:text-yellow-500 transition-colors">Services</a>
            <Link to="/portfolio" className="text-sm font-bold text-gray-500 hover:text-yellow-500 transition-colors">Portfolio</Link>
            <Link to="/solutions" className="text-sm font-bold text-gray-500 hover:text-yellow-500 transition-colors">Solutions</Link>
          </div>
          <Link to="/home" className="bg-yellow-400 hover:bg-black text-white px-8 py-3 rounded-full font-bold transition-all shadow-xl shadow-yellow-100 active:scale-95">
            Accéder à l'App
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="text-left space-y-8 animate-in slide-in-from-left duration-1000">
            <div className="inline-flex items-center gap-2 bg-yellow-50 text-yellow-700 px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest border border-yellow-100">
              <Sparkles size={14} className="animate-pulse" /> L'Evangile à l'heure du Digital
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-gray-900 leading-[1.1]">
              Propulsez votre <span className="text-yellow-500">Ministère</span> vers de nouveaux sommets.
            </h1>
            <p className="text-xl text-gray-500 max-w-xl leading-relaxed">
              La plateforme SaaS numéro 1 en Afrique pour les pasteurs et évangélistes. Design, Réseaux Sociaux, Sites Web et Intelligence Artificielle.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/home" className="bg-yellow-400 hover:bg-black text-white px-10 py-5 rounded-full text-lg font-black transition-all shadow-2xl shadow-yellow-200 flex items-center justify-center gap-3 group">
                Commencer maintenant <ArrowRight className="group-hover:translate-x-2 transition-transform" />
              </Link>
              <button className="bg-white border-2 border-gray-100 hover:border-yellow-400 text-gray-900 px-10 py-5 rounded-full text-lg font-black transition-all flex items-center justify-center gap-3">
                <Play size={20} className="fill-current" /> Voir la démo
              </button>
            </div>
          </div>
          <div className="relative animate-in zoom-in duration-1000">
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-yellow-400/10 rounded-full blur-3xl" />
            <img 
              src="https://images.unsplash.com/photo-1510519133417-2ad9c3e94bd0?auto=format&fit=crop&q=80&w=800" 
              className="rounded-[4rem] shadow-2xl border-8 border-white relative z-10 w-full object-cover aspect-video lg:aspect-square" 
              alt="Ministry Impact" 
            />
          </div>
        </div>
      </section>

      {/* Summary Section - All Services */}
      <section id="services" className="py-24 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-yellow-600">Résumé des Services</h2>
            <h3 className="text-4xl font-black text-gray-900">Un écosystème complet pour l'Eglise</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all group">
              <div className="w-12 h-12 bg-yellow-100 rounded-2xl flex items-center justify-center text-yellow-600 mb-6 group-hover:bg-yellow-400 group-hover:text-white transition-colors">
                <Megaphone size={24} />
              </div>
              <h4 className="text-xl font-bold mb-3">Boost Social</h4>
              <p className="text-sm text-gray-500 mb-6">Maximisez la portée de vos cultes sur Facebook, Instagram et TikTok.</p>
              <Link to="/boost" className="text-yellow-600 font-bold text-xs flex items-center gap-2 group-hover:gap-3 transition-all">En savoir plus <ArrowRight size={14}/></Link>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all group">
              <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600 mb-6 group-hover:bg-orange-400 group-hover:text-white transition-colors">
                <Palette size={24} />
              </div>
              <h4 className="text-xl font-bold mb-3">Design Pro</h4>
              <p className="text-sm text-gray-500 mb-6">Logos ministériels et affiches 4K pour vos événements spirituels.</p>
              <Link to="/design" className="text-orange-600 font-bold text-xs flex items-center gap-2 group-hover:gap-3 transition-all">En savoir plus <ArrowRight size={14}/></Link>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all group">
              <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-400 group-hover:text-white transition-colors">
                <Globe size={24} />
              </div>
              <h4 className="text-xl font-bold mb-3">Web & Apps</h4>
              <p className="text-sm text-gray-500 mb-6">Sites web et applications mobiles sur mesure pour votre église.</p>
              <Link to="/web-app" className="text-blue-600 font-bold text-xs flex items-center gap-2 group-hover:gap-3 transition-all">En savoir plus <ArrowRight size={14}/></Link>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all group">
              <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center text-purple-600 mb-6 group-hover:bg-purple-400 group-hover:text-white transition-colors">
                <BookOpen size={24} />
              </div>
              <h4 className="text-xl font-bold mb-3">Formations</h4>
              <p className="text-sm text-gray-500 mb-6">E-books et cours vidéos pour maîtriser la communication digitale.</p>
              <Link to="/shop" className="text-purple-600 font-bold text-xs flex items-center gap-2 group-hover:gap-3 transition-all">En savoir plus <ArrowRight size={14}/></Link>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio & Project Gallery Section */}
      <section id="portfolio" className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 mb-16 text-center">
          <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-yellow-600 mb-4">Portfolio d'Excellence</h2>
          <h3 className="text-4xl font-black text-gray-900 mb-8">Certains de nos travaux récents</h3>
          <p className="text-gray-500 max-w-2xl mx-auto">Découvrez la qualité supérieure de nos logos et affiches réalisés pour des ministères à travers toute l'Afrique.</p>
        </div>
        
        {/* Automated Slider */}
        <div className="bg-gray-50/50 py-12 rounded-[4rem] mb-20">
          <LogoPortfolioSlider />
        </div>

        {/* Project Gallery Grid */}
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-10">
            <div className="space-y-2">
              <h4 className="text-2xl font-black text-gray-900">Galerie de Projets</h4>
              <p className="text-gray-500 text-sm">Cliquez sur une image pour l'agrandir</p>
            </div>
            <Link to="/portfolio" className="hidden sm:flex items-center gap-2 bg-black text-white px-6 py-3 rounded-full font-bold text-sm hover:bg-yellow-400 hover:text-black transition-all">
              Voir tout le portfolio <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {PORTFOLIO_IMAGES.slice(0, 8).map((img, idx) => (
              <div 
                key={idx} 
                className="group relative aspect-square rounded-[2rem] overflow-hidden cursor-pointer shadow-lg hover:shadow-yellow-200 transition-all duration-500"
                onClick={() => setSelectedImage(img)}
              >
                <img 
                  src={img} 
                  alt={`Projet réalisé ${idx + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-yellow-500 shadow-xl scale-50 group-hover:scale-100 transition-transform">
                    <Maximize2 size={24} />
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center sm:hidden">
             <Link to="/portfolio" className="inline-flex items-center gap-2 bg-black text-white px-8 py-4 rounded-full font-bold text-sm">
              Voir tout le portfolio <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Image Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-300"
          onClick={() => setSelectedImage(null)}
        >
          <button className="absolute top-10 right-10 p-3 bg-white/10 hover:bg-yellow-400 text-white rounded-full transition-all">
            <X size={32} />
          </button>
          <img 
            src={selectedImage} 
            className="max-w-full max-h-[90vh] rounded-[3rem] shadow-2xl animate-in zoom-in duration-300" 
            alt="Projet agrandi" 
          />
        </div>
      )}

      {/* Solutions Detailed Sections */}
      <section id="solutions" className="py-24 space-y-32">
        {/* Boost Visibility */}
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 order-2 lg:order-1">
            <h4 className="text-3xl font-black text-gray-900">Boost de visibilité : <br/>Gagnez des âmes en ligne</h4>
            <p className="text-gray-500 leading-relaxed text-lg">
              Nos stratégies de publicité ciblée permettent à vos enseignements de toucher les personnes qui en ont le plus besoin. Ne soyez plus invisible sur Facebook et TikTok.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {['Ciblage par ville', 'Audience chrétienne', 'Rapports hebdo', 'Optimisation budget'].map(f => (
                <div key={f} className="flex items-center gap-3 font-bold text-gray-700">
                  <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center text-white"><Check size={14}/></div>
                  {f}
                </div>
              ))}
            </div>
            <Link to="/boost" className="inline-flex bg-black text-white px-8 py-4 rounded-full font-bold hover:bg-yellow-400 hover:text-black transition-all">Essayer le boost social</Link>
          </div>
          <div className="order-1 lg:order-2 bg-yellow-400/5 p-8 rounded-[3rem]">
            <img src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800" className="rounded-[2.5rem] shadow-2xl" alt="Social Boost" />
          </div>
        </div>

        {/* Branding & Design */}
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="bg-orange-400/5 p-8 rounded-[3rem]">
            <img src="https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=800" className="rounded-[2.5rem] shadow-2xl" alt="Logo Design" />
          </div>
          <div className="space-y-8">
            <h4 className="text-3xl font-black text-gray-900">Branding : Une identité qui <br/>honore votre appel</h4>
            <p className="text-gray-500 leading-relaxed text-lg">
              Un logo n'est pas qu'une image, c'est le visage de votre ministère. Nos designers spécialisés créent des identités visuelles fortes et spirituelles.
            </p>
            <div className="space-y-4">
              <div className="p-6 bg-white rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4">
                <Palette className="text-orange-500" />
                <span className="font-bold text-black">Designs 100% Originaux</span>
              </div>
              <div className="p-6 bg-white rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4">
                <ShieldCheck className="text-orange-500" />
                <span className="font-bold text-black">Propriété intellectuelle totale</span>
              </div>
            </div>
            <Link to="/design" className="inline-flex bg-black text-white px-8 py-4 rounded-full font-bold hover:bg-orange-400 transition-all">Commander un design</Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white pt-24 pb-12 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 border-b border-white/10 pb-16">
          <div className="col-span-1 md:col-span-2 space-y-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-yellow-400 rounded-2xl flex items-center justify-center font-black text-black text-xl">CB</div>
              <span className="font-black text-3xl tracking-tighter">Church Booster AI</span>
            </div>
            <p className="text-gray-400 text-lg max-w-sm">
              Le partenaire digital des serviteurs de Dieu en Afrique. Propulsé par Yeshuaa Design.
            </p>
          </div>
          <div>
            <h4 className="font-black text-lg mb-8 uppercase tracking-widest text-yellow-400">Liens</h4>
            <ul className="space-y-4 text-gray-400 font-bold">
              <li><Link to="/home" className="hover:text-yellow-400">Accueil App</Link></li>
              <li><Link to="/blog" className="hover:text-yellow-400">Blog</Link></li>
              <li><Link to="/shop" className="hover:text-yellow-400">Boutique</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-black text-lg mb-8 uppercase tracking-widest text-yellow-400">Contact</h4>
            <ul className="space-y-4 text-gray-400 font-bold">
              <li>Abidjan, Cote d'ivoire</li>
              <li>support@churchbooster.ai</li>
              <li>+225 0595755032</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-12 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Church Booster AI. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
