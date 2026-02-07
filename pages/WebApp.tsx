
import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Layout, Smartphone, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';

interface WebAppProps {
  addOrder: (type: string, details: any) => void;
}

const WebApp: React.FC<WebAppProps> = ({ addOrder }) => {
  const [formData, setFormData] = useState({ description: '', prefix: '+243', whatsapp: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addOrder('Site Web / App Mobile', { ...formData, whatsapp: `${formData.prefix} ${formData.whatsapp}` });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-8">
        <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto text-blue-600">
          <CheckCircle2 size={48} />
        </div>
        <h2 className="text-3xl font-bold text-gray-900">Demande de Projet reçue</h2>
        <p className="text-xl text-gray-600">
          Notre équipe de développeurs chrétiens va analyser votre projet. Nous vous contacterons sur WhatsApp sous 24h.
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
        <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 p-10 text-white">
          <h1 className="text-4xl font-extrabold mb-4">Votre Ministère Partout</h1>
          <p className="text-yellow-50 max-w-xl">
            Créez un site web professionnel ou une application mobile dédiée pour votre église. Streaming live, dons en ligne, et gestion des membres.
          </p>
          <div className="flex gap-4 mt-8">
            <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm border border-white/30 text-sm">
              <Layout size={18} /> Site Web
            </div>
            <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm border border-white/30 text-sm">
              <Smartphone size={18} /> App Mobile
            </div>
          </div>
        </div>

        <div className="p-10">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-4">
              <label className="block text-xl font-bold text-gray-800">Décrivez votre projet</label>
              <p className="text-gray-500 text-sm italic">Parlez-nous de ce que vous voulez : un site vitrine ? une app avec chat ? un système de diffusion ?</p>
              <textarea
                required
                rows={6}
                placeholder="Mon église souhaite une application mobile..."
                className="w-full px-6 py-4 rounded-3xl bg-gray-50 border-2 border-transparent focus:border-yellow-400 focus:bg-white transition-all outline-none text-black"
                value={formData.description}
                onChange={e => setFormData(prev => ({ ...prev, description: e.target.value }))}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Numéro WhatsApp pour le suivi</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="+243"
                    className="w-20 bg-gray-50 border-none rounded-full px-4 py-4 text-sm focus:ring-2 focus:ring-yellow-400 outline-none text-black font-bold text-center"
                    value={formData.prefix}
                    onChange={e => setFormData(prev => ({ ...prev, prefix: e.target.value }))}
                  />
                  <div className="relative flex-1">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                      <MessageSquare size={18} />
                    </div>
                    <input
                      type="tel"
                      required
                      placeholder="000 000 000"
                      className="w-full pl-12 pr-6 py-4 rounded-full bg-gray-50 border-none focus:ring-2 focus:ring-yellow-400 outline-none text-black"
                      value={formData.whatsapp}
                      onChange={e => setFormData(prev => ({ ...prev, whatsapp: e.target.value }))}
                    />
                  </div>
                </div>
              </div>
              <button
                type="submit"
                className="bg-yellow-400 hover:bg-yellow-500 text-white h-14 rounded-full font-bold shadow-lg shadow-yellow-200 transition-all flex items-center justify-center gap-2 px-8"
              >
                Envoyer ma demande
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default WebApp;
