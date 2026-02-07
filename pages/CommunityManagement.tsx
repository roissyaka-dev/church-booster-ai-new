
import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Share2, Users, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CommunityManagementProps {
  addOrder: (type: string, details: any) => void;
}

const CommunityManagement: React.FC<CommunityManagementProps> = ({ addOrder }) => {
  const [formData, setFormData] = useState({ ministry: '', links: '', objective: '', prefix: '+243', whatsapp: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addOrder('Community Management', { ...formData, whatsapp: `${formData.prefix} ${formData.whatsapp}` });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-8">
        <div className="w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center mx-auto text-yellow-600">
          <CheckCircle2 size={48} />
        </div>
        <h2 className="text-3xl font-bold text-gray-900">Demande de Gestion Reçue</h2>
        <p className="text-xl text-gray-600">
          Une équipe dédiée va analyser vos réseaux sociaux. Nous reviendrons vers vous pour une stratégie d'impact sur WhatsApp.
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
        <div className="bg-yellow-400 p-10 text-white">
          <h1 className="text-4xl font-extrabold mb-4 flex items-center gap-3">
            <Share2 /> Gestion de Pages
          </h1>
          <p className="text-yellow-50 max-w-xl text-lg">
            Laissez-nous gérer votre présence quotidienne. Publication de versets, modération de commentaires et animation de votre communauté chrétienne.
          </p>
          <div className="flex gap-4 mt-8">
            <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-xl text-sm border border-white/20">
              <Users size={18} /> Engagement
            </div>
            <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-xl text-sm border border-white/20">
              <Heart size={18} /> Croissance
            </div>
          </div>
        </div>

        <div className="p-10 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-800 underline decoration-yellow-400">Pourquoi nous déléguer ?</h2>
              <ul className="space-y-4">
                {[
                  "Libérez du temps pour la prière et l'étude",
                  "Publications régulières et professionnelles",
                  "Réponse rapide aux messages des fidèles",
                  "Rapport de croissance chaque fin de mois"
                ].map((t, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-600">
                    <div className="mt-1 w-5 h-5 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center shrink-0">
                      <CheckCircle2 size={12} />
                    </div>
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 bg-gray-50 p-6 rounded-[2.5rem]">
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1 px-2 uppercase tracking-wider">Nom du Ministère</label>
                <input
                  required
                  placeholder="Nom de l'Eglise / Orateur"
                  className="w-full px-4 py-3 rounded-2xl border-none focus:ring-2 focus:ring-yellow-400 outline-none bg-white text-black placeholder-gray-400 shadow-sm border border-gray-100"
                  value={formData.ministry}
                  onChange={e => setFormData(prev => ({ ...prev, ministry: e.target.value }))}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1 px-2 uppercase tracking-wider">Liens des pages actuelles</label>
                <input
                  placeholder="FB, Insta, TikTok..."
                  className="w-full px-4 py-3 rounded-2xl border-none focus:ring-2 focus:ring-yellow-400 outline-none bg-white text-black placeholder-gray-400 shadow-sm border border-gray-100"
                  value={formData.links}
                  onChange={e => setFormData(prev => ({ ...prev, links: e.target.value }))}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1 px-2 uppercase tracking-wider">Objectif principal</label>
                <textarea
                  placeholder="Ex: Gagner plus d'âmes, annoncer les cultes..."
                  className="w-full px-4 py-3 rounded-2xl border-none focus:ring-2 focus:ring-yellow-400 outline-none bg-white text-black placeholder-gray-400 shadow-sm border border-gray-100"
                  value={formData.objective}
                  onChange={e => setFormData(prev => ({ ...prev, objective: e.target.value }))}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-1 px-2 uppercase tracking-wider">WhatsApp</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="+243"
                    className="w-20 bg-white border border-gray-100 rounded-2xl px-3 py-3 text-sm focus:ring-2 focus:ring-yellow-400 outline-none text-black font-bold shadow-sm"
                    value={formData.prefix}
                    onChange={e => setFormData(prev => ({ ...prev, prefix: e.target.value }))}
                  />
                  <input
                    required
                    placeholder="000 000 000"
                    className="flex-1 px-4 py-3 rounded-2xl border-none focus:ring-2 focus:ring-yellow-400 outline-none bg-white text-black placeholder-gray-400 shadow-sm border border-gray-100"
                    value={formData.whatsapp}
                    onChange={e => setFormData(prev => ({ ...prev, whatsapp: e.target.value }))}
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full bg-yellow-400 hover:bg-yellow-500 text-white py-4 rounded-full font-bold shadow-lg shadow-yellow-100 transition-all active:scale-[0.98]"
              >
                Demander un dévis de gestion
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunityManagement;
