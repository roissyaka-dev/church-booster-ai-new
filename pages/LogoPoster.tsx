
import React, { useState } from 'react';
import { ArrowLeft, ShoppingCart, Upload, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import LogoPortfolioSlider from '../components/LogoPortfolioSlider';

interface LogoPosterProps {
  addOrder: (type: string, details: any) => void;
}

const LogoPoster: React.FC<LogoPosterProps> = ({ addOrder }) => {
  const [orderType, setOrderType] = useState<'logo' | 'poster'>('logo');
  const [formData, setFormData] = useState({
    name: '',
    symbols: '',
    details: '',
    prefix: '+243',
    whatsapp: '',
    posterText: '',
    imagesCount: 0
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalPrice = orderType === 'logo' ? '25$ (15 000 FCFA)' : '10$ (5 000 FCFA)';
    addOrder(orderType === 'logo' ? 'Création de Logo' : 'Création d\'Affiche', {
      ...formData,
      price: finalPrice,
      whatsapp: `${formData.prefix} ${formData.whatsapp}`
    });
    setSubmitted(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const count = e.target.files?.length || 0;
    if (count > 25) {
      alert("Vous ne pouvez pas importer plus de 25 images.");
      return;
    }
    setFormData(prev => ({ ...prev, imagesCount: count }));
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-8 animate-in zoom-in duration-500">
        <div className="w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center mx-auto text-yellow-600">
          <CheckCircle2 size={48} />
        </div>
        <h2 className="text-3xl font-black text-gray-900">Commande en attente</h2>
        <p className="text-xl text-gray-600 font-medium">
          Merci pour votre confiance. Votre commande est enregistrée. Vous pouvez consulter le statut dans votre liste d'attente (Mon Profil).
        </p>
        <Link to="/home" className="inline-block bg-yellow-400 hover:bg-black text-white px-10 py-4 rounded-full font-black shadow-xl transition-all active:scale-95">
          Retour à l'accueil
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 animate-in fade-in duration-500">
      <Link to="/home" className="flex items-center gap-2 text-gray-500 hover:text-yellow-600 transition-colors mb-8 font-bold">
        <ArrowLeft size={20} /> Retour à l'accueil
      </Link>

      <div className="text-center mb-12">
        <h1 className="text-4xl font-black text-gray-900 mb-4">Branding & Design Graphique</h1>
        <p className="text-gray-500 max-w-2xl mx-auto font-medium">
          Confiez votre identité visuelle à des experts qui partagent vos valeurs chrétiennes.
        </p>
      </div>

      {/* Slider de 4 slides de 4 images tournant en boucle */}
      <LogoPortfolioSlider />

      <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div className="space-y-6 lg:sticky lg:top-24">
          <h2 className="text-3xl font-black text-gray-900">Choisissez votre service</h2>
          
          <div 
            onClick={() => setOrderType('logo')}
            className={`p-8 rounded-[2.5rem] border-2 transition-all cursor-pointer shadow-lg ${
              orderType === 'logo' ? 'border-yellow-400 bg-yellow-50 shadow-yellow-100' : 'border-gray-100 hover:border-yellow-200'
            }`}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 bg-yellow-400 rounded-2xl flex items-center justify-center text-white shadow-lg">
                <ShoppingCart size={24} />
              </div>
              <div className="text-right">
                <span className="block text-2xl font-black text-yellow-600">25$</span>
                <span className="text-[10px] font-black uppercase text-gray-400">15 000 FCFA</span>
              </div>
            </div>
            <h3 className="text-xl font-black text-gray-900 mb-2">Logo Ministère</h3>
            <p className="text-sm text-gray-500 leading-relaxed font-medium">Une identité visuelle forte qui reflète l'onction et la vision de votre appel pastoral.</p>
          </div>

          <div 
            onClick={() => setOrderType('poster')}
            className={`p-8 rounded-[2.5rem] border-2 transition-all cursor-pointer shadow-lg ${
              orderType === 'poster' ? 'border-yellow-400 bg-yellow-50 shadow-yellow-100' : 'border-gray-100 hover:border-yellow-200'
            }`}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 bg-black rounded-2xl flex items-center justify-center text-white shadow-lg">
                <Upload size={24} />
              </div>
              <div className="text-right">
                <span className="block text-2xl font-black text-gray-900">10$</span>
                <span className="text-[10px] font-black uppercase text-gray-400">5 000 FCFA</span>
              </div>
            </div>
            <h3 className="text-xl font-black text-gray-900 mb-2">Affiche d'Événement</h3>
            <p className="text-sm text-gray-500 leading-relaxed font-medium">Annoncez vos cultes, conventions et séminaires avec des visuels percutants de qualité 4K.</p>
          </div>
        </div>

        <div className="bg-white p-8 sm:p-10 rounded-[3rem] shadow-2xl border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            <h3 className="text-2xl font-black text-gray-800 border-b border-gray-100 pb-6 mb-2">Configuration de commande</h3>
            
            {orderType === 'logo' ? (
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-black uppercase text-gray-400 tracking-widest mb-2 px-2">Nom du Ministère</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Ministère International de la Foi"
                    className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-yellow-400 outline-none text-black font-bold"
                    value={formData.name}
                    onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-xs font-black uppercase text-gray-400 tracking-widest mb-2 px-2">Symboles souhaités (Croix, Bible...)</label>
                  <input
                    type="text"
                    placeholder="Séparez les symboles par des virgules"
                    className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-yellow-400 outline-none text-black font-bold"
                    value={formData.symbols}
                    onChange={e => setFormData(prev => ({ ...prev, symbols: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-xs font-black uppercase text-gray-400 tracking-widest mb-2 px-2">Autres détails ou couleurs</label>
                  <textarea
                    rows={3}
                    placeholder="Précisez vos préférences de couleurs ou de style..."
                    className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-yellow-400 outline-none text-black font-bold"
                    value={formData.details}
                    onChange={e => setFormData(prev => ({ ...prev, details: e.target.value }))}
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-black uppercase text-gray-400 tracking-widest mb-2 px-2">Texte complet de l'affiche</label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Titre de l'événement, date, heure, lieu, orateurs..."
                    className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-yellow-400 outline-none text-black font-bold"
                    value={formData.posterText}
                    onChange={e => setFormData(prev => ({ ...prev, posterText: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-xs font-black uppercase text-gray-400 tracking-widest mb-2 px-2">Importation des images (Maximum 25)</label>
                  <div className="border-2 border-dashed border-gray-200 rounded-[2rem] p-10 text-center hover:border-yellow-400 transition-colors cursor-pointer group bg-gray-50">
                    <input 
                      type="file" 
                      multiple 
                      className="hidden" 
                      id="poster-images" 
                      accept="image/*"
                      onChange={handleFileChange} 
                    />
                    <label htmlFor="poster-images" className="cursor-pointer">
                      <Upload className="mx-auto text-gray-300 group-hover:text-yellow-500 mb-4 transition-colors" size={48} />
                      <p className="text-sm font-bold text-gray-500">Cliquez pour importer vos photos</p>
                      <p className="text-[10px] text-gray-400 mt-2 uppercase tracking-widest">Format JPG, PNG supportés</p>
                      {formData.imagesCount > 0 && (
                        <div className="mt-4 inline-flex items-center gap-2 bg-yellow-400 text-white px-4 py-1.5 rounded-full text-xs font-black">
                          {formData.imagesCount} images sélectionnées
                        </div>
                      )}
                    </label>
                  </div>
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-black uppercase text-gray-400 tracking-widest mb-2 px-2">Votre numéro WhatsApp</label>
              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="+243"
                  className="w-24 bg-gray-50 border-none rounded-2xl px-4 py-4 text-sm focus:ring-2 focus:ring-yellow-400 outline-none text-black font-black text-center"
                  value={formData.prefix}
                  onChange={e => setFormData(prev => ({ ...prev, prefix: e.target.value }))}
                />
                <input
                  type="tel"
                  required
                  placeholder="000 000 000"
                  className="flex-1 px-6 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-yellow-400 outline-none text-black font-bold"
                  value={formData.whatsapp}
                  onChange={e => setFormData(prev => ({ ...prev, whatsapp: e.target.value }))}
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-yellow-400 hover:bg-black text-white py-5 rounded-full font-black shadow-2xl shadow-yellow-100 transition-all active:scale-95 text-lg uppercase tracking-widest"
            >
              Passer la commande
            </button>
            <p className="text-center text-[10px] text-gray-400 font-bold uppercase tracking-widest">Paiement sécurisé • Livraison sous 24h-48h</p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LogoPoster;
