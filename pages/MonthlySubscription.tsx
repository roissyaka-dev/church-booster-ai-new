
import React, { useState, useEffect } from 'react';
import { ArrowLeft, CheckCircle2, Infinity, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PORTFOLIO_IMAGES } from '../constants';

interface MonthlySubscriptionProps {
  addOrder: (type: string, details: any) => void;
}

const PosterPortfolioSlider: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 4; // 4 slides de 4 images

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 4000);
    return () => clearInterval(timer);
  }, [totalSlides]);

  return (
    <div className="w-full overflow-hidden py-12">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-gray-800">Nos Réalisations Récentes</h3>
        <p className="text-gray-500">Aperçu de la qualité de nos affiches illimitées</p>
      </div>
      <div 
        className="flex transition-transform duration-1000 ease-in-out" 
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {Array.from({ length: totalSlides }).map((_, slideIdx) => (
          <div key={slideIdx} className="min-w-full grid grid-cols-2 md:grid-cols-4 gap-6 px-4">
            {PORTFOLIO_IMAGES.slice(slideIdx * 4, (slideIdx * 4) + 4).map((img, imgIdx) => (
              <div key={imgIdx} className="aspect-[3/4] rounded-3xl overflow-hidden shadow-lg border border-gray-100 hover:scale-105 transition-transform duration-500">
                <img src={img} alt={`Affiche portfolio ${imgIdx}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

const MonthlySubscription: React.FC<MonthlySubscriptionProps> = ({ addOrder }) => {
  const [formData, setFormData] = useState({ ministryName: '', prefix: '+243', whatsapp: '', plan: 'mensuel' });
  const [submitted, setSubmitted] = useState(false);

  const pricing = {
    mensuel: { usd: '152$', fcfa: '85 000 FCFA' },
    trimestriel: { usd: '410$', fcfa: '230 000 FCFA' }, // ~10% de réduction
    annuel: { usd: '1460$', fcfa: '815 000 FCFA' }   // ~20% de réduction (2 mois gratuits)
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const planDetails = pricing[formData.plan as keyof typeof pricing];
    addOrder('Forfait Affiches Illimités', { 
      ...formData, 
      whatsapp: `${formData.prefix} ${formData.whatsapp}`,
      price: planDetails.usd 
    });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-8">
        <div className="w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center mx-auto text-yellow-600">
          <CheckCircle2 size={48} />
        </div>
        <h2 className="text-3xl font-bold text-gray-900">Demande d'Abonnement Reçue</h2>
        <p className="text-xl text-gray-600">
          Gloire à Dieu ! Nous avons bien reçu votre demande pour le forfait illimité. Notre équipe vous contactera sur WhatsApp pour activer votre accès premium.
        </p>
        <Link to="/home" className="inline-block bg-yellow-400 hover:bg-yellow-500 text-white px-8 py-3 rounded-full font-bold shadow-lg transition-all">
          Retour à l'accueil
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-12">
      <Link to="/home" className="flex items-center gap-2 text-gray-500 hover:text-yellow-600 transition-colors mb-4">
        <ArrowLeft size={20} /> Retour
      </Link>

      <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-gray-100">
        <div className="bg-gradient-to-br from-yellow-400 to-yellow-500 p-10 text-white relative">
          <div className="absolute top-10 right-10 opacity-20">
            <Infinity size={120} />
          </div>
          <h1 className="text-4xl font-extrabold mb-4">Affiches Illimitées</h1>
          <p className="text-yellow-50 max-w-xl text-lg">
            Ne vous souciez plus du coût par affiche. Un seul forfait pour couvrir tous vos cultes, veillées et événements du mois. Profitez de la puissance du design sans limites.
          </p>
          <div className="mt-8 inline-flex items-center gap-2 bg-white/20 px-6 py-2 rounded-full border border-white/30 backdrop-blur-sm">
            <Zap size={20} className="text-white" />
            <span className="font-bold">Production Rapide 24h/24</span>
          </div>
        </div>

        <div className="p-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              { title: 'Qualité HD', desc: 'Designs premiums pour réseaux et impression' },
              { title: 'Modifs illimitées', desc: 'Jusqu\'à votre entière satisfaction' },
              { title: 'Support Prioritaire', desc: 'Contact direct WhatsApp dédié' }
            ].map((item, i) => (
              <div key={i} className="p-6 bg-yellow-50/50 rounded-3xl border border-yellow-100">
                <p className="font-bold text-gray-800 mb-1">{item.title}</p>
                <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-bold text-gray-700 ml-2">Nom du Ministère / Pasteur</label>
                <input
                  required
                  type="text"
                  placeholder="Ex: Église de la Résurrection"
                  className="w-full px-5 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-yellow-400 outline-none text-black"
                  value={formData.ministryName}
                  onChange={e => setFormData(prev => ({ ...prev, ministryName: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-bold text-gray-700 ml-2">Numéro WhatsApp</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="+243"
                    className="w-20 bg-gray-50 border-none rounded-2xl px-3 py-4 text-sm focus:ring-2 focus:ring-yellow-400 outline-none text-black font-bold text-center"
                    value={formData.prefix}
                    onChange={e => setFormData(prev => ({ ...prev, prefix: e.target.value }))}
                  />
                  <input
                    required
                    type="tel"
                    placeholder="000 000 000"
                    className="flex-1 px-5 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-yellow-400 outline-none text-black"
                    value={formData.whatsapp}
                    onChange={e => setFormData(prev => ({ ...prev, whatsapp: e.target.value }))}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <label className="block text-sm font-bold text-gray-700 ml-2">Choisissez votre Forfait</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {(Object.keys(pricing) as Array<keyof typeof pricing>).map((planId) => (
                  <label key={planId} className="cursor-pointer">
                    <input
                      type="radio"
                      name="plan"
                      className="hidden"
                      checked={formData.plan === planId}
                      onChange={() => setFormData(prev => ({ ...prev, plan: planId }))}
                    />
                    <div className={`p-6 rounded-[2rem] border-2 text-center transition-all duration-300 ${
                      formData.plan === planId 
                        ? 'border-yellow-400 bg-yellow-50 shadow-lg scale-[1.02]' 
                        : 'border-gray-100 hover:border-gray-200 bg-white'
                    }`}>
                      <p className="font-bold text-gray-800 capitalize mb-1">{planId}</p>
                      <p className="text-yellow-600 font-black text-2xl">{pricing[planId].usd}</p>
                      <p className="text-[10px] text-gray-400 font-bold uppercase mt-1">{pricing[planId].fcfa}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-yellow-400 hover:bg-yellow-500 text-white py-5 rounded-full font-bold shadow-xl shadow-yellow-100 transition-all active:scale-[0.98] text-lg"
            >
              Souscrire au forfait illimité
            </button>
          </form>
        </div>
      </div>

      <PosterPortfolioSlider />
    </div>
  );
};

export default MonthlySubscription;
