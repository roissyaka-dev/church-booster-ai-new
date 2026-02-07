
import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Send } from 'lucide-react';
import { Link } from 'react-router-dom';

interface SocialBoostProps {
  addOrder: (type: string, details: any) => void;
}

const SocialBoost: React.FC<SocialBoostProps> = ({ addOrder }) => {
  const [formData, setFormData] = useState({
    platforms: [] as string[],
    type: 'page',
    link: '',
    prefix: '+243',
    whatsapp: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const platforms = [
    { id: 'facebook', label: 'Facebook', img: 'https://images.unsplash.com/photo-1562577309-4932fdd64cd1?auto=format&fit=crop&q=80&w=200' },
    { id: 'instagram', label: 'Instagram', img: 'https://images.Sc.com/photo-1611262588024-d12430b98920?auto=format&fit=crop&q=80&w=200' },
    { id: 'tiktok', label: 'TikTok', img: 'https://images.unsplash.com/photo-1611605698335-8b1569810432?auto=format&fit=crop&q=80&w=200' },
    { id: 'youtube', label: 'YouTube', img: 'https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&q=80&w=200' }
  ];

  const handleTogglePlatform = (id: string) => {
    setFormData(prev => ({
      ...prev,
      platforms: prev.platforms.includes(id) 
        ? prev.platforms.filter(p => p !== id) 
        : [...prev.platforms, id]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addOrder('Boost Réseaux Sociaux', { ...formData, whatsapp: `${formData.prefix} ${formData.whatsapp}` });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-8">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto text-green-600">
          <CheckCircle2 size={48} />
        </div>
        <h2 className="text-3xl font-bold text-gray-900">Demande Envoyée !</h2>
        <p className="text-xl text-gray-600">
          Que Dieu vous bénisse ! Un dévis personnalisé vous sera envoyé par WhatsApp par notre assistance dans les plus brefs délais.
        </p>
        <Link to="/home" className="inline-block bg-yellow-400 hover:bg-yellow-500 text-white px-8 py-3 rounded-full font-bold shadow-lg transition-all">
          Retour à l'accueil
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Link to="/home" className="flex items-center gap-2 text-gray-500 hover:text-yellow-600 transition-colors mb-8">
        <ArrowLeft size={20} /> Retour
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Boost de Visibilité Sociale</h1>
            <p className="text-gray-600 leading-relaxed">
              Ne laissez plus vos messages d'impact dans l'ombre. Propulsez vos cultes et enseignements vers une audience ciblée de milliers de personnes.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex gap-4 p-4 bg-yellow-50 rounded-2xl border border-yellow-100">
              <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center text-white shrink-0">1</div>
              <div>
                <p className="font-bold text-gray-800">Ciblage Précis</p>
                <p className="text-sm text-gray-500">Nous ciblons les personnes intéressées par l'Evangile dans votre région.</p>
              </div>
            </div>
            <div className="flex gap-4 p-4 bg-yellow-50 rounded-2xl border border-yellow-100">
              <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center text-white shrink-0">2</div>
              <div>
                <p className="font-bold text-gray-800">Plus d'Interactions</p>
                <p className="text-sm text-gray-500">Boostez les j'aime, partages et commentaires pour devenir viral.</p>
              </div>
            </div>
          </div>

          <img 
            src="https://images.unsplash.com/photo-1557838923-2985c318be48?auto=format&fit=crop&q=80&w=600" 
            alt="Promotion" 
            className="rounded-3xl shadow-xl w-full object-cover h-48" 
          />
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-4">Choisissez les réseaux (Plusieurs choix possibles)</label>
              <div className="grid grid-cols-2 gap-3">
                {platforms.map(p => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => handleTogglePlatform(p.id)}
                    className={`flex items-center gap-3 p-3 rounded-2xl border-2 transition-all ${
                      formData.platforms.includes(p.id) 
                        ? 'border-yellow-400 bg-yellow-50' 
                        : 'border-gray-100 hover:border-gray-200'
                    }`}
                  >
                    <div className="w-6 h-6 rounded-full overflow-hidden shrink-0">
                      <img src={p.img} alt="" className="w-full h-full object-cover" />
                    </div>
                    <span className="text-sm font-bold text-black">{p.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-3">Type de Boost</label>
              <div className="flex gap-4">
                {['page', 'publication'].map(type => (
                  <label key={type} className="flex-1 cursor-pointer">
                    <input
                      type="radio"
                      name="type"
                      className="hidden"
                      checked={formData.type === type}
                      onChange={() => setFormData(prev => ({ ...prev, type }))}
                    />
                    <div className={`text-center py-2 px-4 rounded-full border-2 text-sm font-medium transition-all ${
                      formData.type === type ? 'border-yellow-400 bg-yellow-50 text-yellow-700' : 'border-gray-100 text-gray-500'
                    }`}>
                      {type === 'page' ? 'La Page' : 'Une Publication'}
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Lien ou Nom de la page</label>
              <input
                type="text"
                required
                placeholder="Ex: https://facebook.com/mon-ministere"
                className="w-full px-4 py-3 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-yellow-400 outline-none text-sm text-black"
                value={formData.link}
                onChange={e => setFormData(prev => ({ ...prev, link: e.target.value }))}
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Votre numéro WhatsApp</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="+243"
                  className="w-20 bg-gray-50 border-none rounded-2xl px-3 py-3 text-sm focus:ring-2 focus:ring-yellow-400 outline-none text-black font-bold"
                  value={formData.prefix}
                  onChange={e => setFormData(prev => ({ ...prev, prefix: e.target.value }))}
                />
                <input
                  type="tel"
                  required
                  placeholder="000 000 000"
                  className="flex-1 px-4 py-3 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-yellow-400 outline-none text-sm text-black"
                  value={formData.whatsapp}
                  onChange={e => setFormData(prev => ({ ...prev, whatsapp: e.target.value }))}
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-yellow-400 hover:bg-yellow-500 text-white py-4 rounded-full font-bold shadow-lg shadow-yellow-200 transition-all flex items-center justify-center gap-2"
            >
              Envoyer ma demande <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SocialBoost;
