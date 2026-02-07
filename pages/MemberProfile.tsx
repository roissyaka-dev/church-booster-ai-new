
import React, { useState } from 'react';
import { UserProfile, ServiceOrder } from '../types';
import { User, Mail, Phone, Church, History, Save, CheckCircle, Clock, Check } from 'lucide-react';

interface MemberProfileProps {
  user: UserProfile;
  orders: ServiceOrder[];
  onUpdateProfile: (profile: Partial<UserProfile>) => void;
}

const MemberProfile: React.FC<MemberProfileProps> = ({ user, orders, onUpdateProfile }) => {
  const [formData, setFormData] = useState({
    name: user.name,
    whatsapp: user.whatsapp || '',
    email: user.email || '',
    ministry: user.ministry || ''
  });
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(formData);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-12 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900">Espace Membre</h1>
          <p className="text-gray-500">Gérez vos informations et suivez l'impact de votre ministère.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Info Form */}
        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-[3rem] shadow-xl border border-gray-100">
            <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <User className="text-yellow-500" /> Vos Coordonnées
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-400 mb-1 px-2 uppercase">Nom complet</label>
                <div className="relative">
                  <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    className="w-full pl-11 pr-4 py-3 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-yellow-400 outline-none text-black text-sm"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 mb-1 px-2 uppercase">Nom du Ministère</label>
                <div className="relative">
                  <Church size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    className="w-full pl-11 pr-4 py-3 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-yellow-400 outline-none text-black text-sm"
                    value={formData.ministry}
                    onChange={e => setFormData({ ...formData, ministry: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 mb-1 px-2 uppercase">WhatsApp</label>
                <div className="relative">
                  <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="tel"
                    className="w-full pl-11 pr-4 py-3 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-yellow-400 outline-none text-black text-sm"
                    value={formData.whatsapp}
                    onChange={e => setFormData({ ...formData, whatsapp: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 mb-1 px-2 uppercase">Email</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="email"
                    className="w-full pl-11 pr-4 py-3 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-yellow-400 outline-none text-black text-sm"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>
              <button
                type="submit"
                className={`w-full py-4 rounded-full font-bold shadow-lg transition-all flex items-center justify-center gap-2 ${
                  saved ? 'bg-green-500 text-white' : 'bg-yellow-400 hover:bg-yellow-500 text-white'
                }`}
              >
                {saved ? <CheckCircle size={18} /> : <Save size={18} />}
                {saved ? "Informations enregistrées" : "Enregistrer les modifications"}
              </button>
            </form>
          </div>
        </div>

        {/* Orders History */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-[3rem] shadow-xl border border-gray-100 h-full">
            <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <History className="text-yellow-500" /> Historique de vos Commandes
            </h2>
            
            <div className="space-y-4">
              {orders.length === 0 ? (
                <div className="text-center py-20 border-2 border-dashed border-gray-100 rounded-3xl">
                  <Clock size={48} className="mx-auto text-gray-200 mb-4" />
                  <p className="text-gray-400 font-medium italic">Vous n'avez pas encore passé de commande.</p>
                </div>
              ) : (
                orders.map((o) => (
                  <div key={o.id} className="p-5 bg-gray-50 rounded-3xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:shadow-md transition-shadow border border-transparent hover:border-yellow-100">
                    <div className="flex gap-4 items-center">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                        o.status === 'Terminé' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'
                      }`}>
                        {o.status === 'Terminé' ? <Check size={20} /> : <Clock size={20} />}
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">{o.type}</p>
                        <p className="text-xs text-gray-400 font-medium">#{o.id} • {o.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 w-full sm:w-auto justify-between">
                      <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                        o.status === 'Terminé' ? 'bg-green-100 text-green-700' : 
                        o.status === 'En cours' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'
                      }`}>
                        {o.status}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemberProfile;
