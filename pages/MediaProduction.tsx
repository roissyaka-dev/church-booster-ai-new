
import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Clapperboard, Mic, PlayCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

interface MediaProductionProps {
  addOrder: (type: string, details: any) => void;
}

const MediaProduction: React.FC<MediaProductionProps> = ({ addOrder }) => {
  const [formData, setFormData] = useState({ type: 'video', description: '', prefix: '+243', whatsapp: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addOrder('Production Spot Media', { ...formData, whatsapp: `${formData.prefix} ${formData.whatsapp}` });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-8">
        <div className="w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center mx-auto text-yellow-600">
          <CheckCircle2 size={48} />
        </div>
        <h2 className="text-3xl font-bold text-gray-900">Projet de Production Reçu</h2>
        <p className="text-xl text-gray-600">
          Nos réalisateurs chrétiens sont prêts à donner vie à votre vision. Nous vous contacterons sur WhatsApp pour les détails techniques.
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

      <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-gray-100">
        <div className="bg-yellow-400 p-10 text-white relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 opacity-10">
            <PlayCircle size={200} />
          </div>
          <h1 className="text-4xl font-extrabold mb-4 flex items-center gap-3">
            <Clapperboard /> Spots Vidéo & Audio
          </h1>
          <p className="text-yellow-50 max-w-xl text-lg">
            Annoncez vos conventions, concerts et séminaires avec une qualité professionnelle. Montage vidéo dynamique et voix off inspirantes.
          </p>
        </div>

        <div className="p-10">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="space-y-8">
              <div className="space-y-4">
                <label className="block text-lg font-bold text-gray-800">Quel support souhaitez-vous ?</label>
                <div className="flex gap-4">
                  {[
                    { id: 'video', label: 'Spot Vidéo', icon: <Clapperboard size={18} /> },
                    { id: 'audio', label: 'Spot Audio', icon: <Mic size={18} /> },
                    { id: 'both', label: 'Les Deux', icon: <PlayCircle size={18} /> }
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setFormData(p => ({ ...p, type: t.id }))}
                      className={`flex-1 flex flex-col items-center gap-2 p-4 rounded-3xl border-2 transition-all ${
                        formData.type === t.id ? 'border-yellow-400 bg-yellow-50 text-yellow-700' : 'border-gray-100 hover:border-gray-200 text-gray-500'
                      }`}
                    >
                      {t.icon}
                      <span className="text-xs font-bold uppercase tracking-tighter">{t.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-6 bg-yellow-50 rounded-3xl border border-yellow-100">
                <h3 className="font-bold text-yellow-800 mb-2 flex items-center gap-2">
                  <PlayCircle size={18} /> Nos Tarifs
                </h3>
                <ul className="text-sm space-y-2 text-yellow-700">
                  <li>• Spot Audio : <strong>20$ (10 000 FCFA)</strong></li>
                  <li>• Spot Vidéo avec voix off : <strong>90$ (40 000 FCFA)</strong></li>
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-2 px-2">Détails du projet (Thème, Dates...)</label>
                <textarea
                  required
                  rows={5}
                  placeholder="Décrivez ce que vous imaginez pour votre spot..."
                  className="w-full px-4 py-3 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-yellow-400 outline-none text-black"
                  value={formData.description}
                  onChange={e => setFormData(prev => ({ ...prev, description: e.target.value }))}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-2 px-2">Numéro WhatsApp</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="+243"
                    className="w-20 bg-gray-50 border-none rounded-2xl px-3 py-3 text-sm focus:ring-2 focus:ring-yellow-400 outline-none text-black font-bold"
                    value={formData.prefix}
                    onChange={e => setFormData(prev => ({ ...prev, prefix: e.target.value }))}
                  />
                  <input
                    required
                    type="tel"
                    placeholder="000 000 000"
                    className="flex-1 px-4 py-3 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-yellow-400 outline-none text-black"
                    value={formData.whatsapp}
                    onChange={e => setFormData(prev => ({ ...prev, whatsapp: e.target.value }))}
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full bg-yellow-400 hover:bg-yellow-500 text-white py-4 rounded-full font-bold shadow-lg shadow-yellow-100 transition-all active:scale-[0.98]"
              >
                Lancer ma production
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default MediaProduction;
