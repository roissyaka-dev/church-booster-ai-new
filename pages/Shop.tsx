
import React from 'react';
import { ArrowLeft, ShoppingBag, ExternalLink, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TESTIMONIALS } from '../constants';
import { Product } from '../types';

interface ShopProps {
  products: Product[];
}

const Shop: React.FC<ShopProps> = ({ products }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-16">
      <div className="flex items-center justify-between">
        <Link to="/home" className="flex items-center gap-2 text-gray-500 hover:text-yellow-600 transition-colors">
          <ArrowLeft size={20} /> Retour
        </Link>
        <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center text-white shadow-lg">
          <ShoppingBag size={20} />
        </div>
      </div>

      <section className="text-center space-y-4 px-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900">Boutique Digitale & Formations</h1>
        <p className="text-gray-500 max-w-2xl mx-auto text-sm sm:text-base">
          Equipez-vous des meilleurs outils et connaissances pour un ministère d'excellence. Formations en ligne et ressources prêtes à l'emploi.
        </p>
      </section>

      {/* Products Grid - Now 2 columns on mobile */}
      <section className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-8">
        {products.map((p) => (
          <div key={p.id} className="bg-white rounded-2xl sm:rounded-3xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-xl transition-all group flex flex-col">
            <div className="aspect-[4/5] relative overflow-hidden">
              <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute top-2 right-2 sm:top-4 sm:right-4 bg-white/90 backdrop-blur-md px-2 py-0.5 sm:px-3 sm:py-1 rounded-full font-bold text-yellow-600 text-[10px] sm:text-sm shadow-sm">
                {p.price}
              </div>
            </div>
            <div className="p-3 sm:p-6 space-y-3 sm:space-y-4 flex-1 flex flex-col">
              <h3 className="font-bold text-gray-800 line-clamp-2 h-8 sm:h-12 text-xs sm:text-base leading-tight">
                {p.name}
              </h3>
              <a 
                href={p.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full bg-yellow-400 hover:bg-yellow-500 text-white py-2 sm:py-3 rounded-full font-bold flex items-center justify-center gap-1 sm:gap-2 transition-all shadow-md active:scale-95 text-[10px] sm:text-sm mt-auto"
              >
                Acheter <ExternalLink size={14} className="sm:w-4 sm:h-4" />
              </a>
            </div>
          </div>
        ))}
      </section>

      {/* Testimonials */}
      <section className="bg-yellow-50 rounded-[2rem] sm:rounded-[3rem] p-6 sm:p-12">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Témoignages de Ministères</h2>
          <div className="flex justify-center gap-1">
            {[1, 2, 3, 4, 5].map(s => <Star key={s} size={14} className="sm:w-4 sm:h-4 fill-yellow-400 text-yellow-400" />)}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-white p-5 sm:p-8 rounded-[1.5rem] sm:rounded-[2rem] shadow-sm flex flex-col sm:flex-row gap-4 sm:gap-6 items-center sm:items-start text-center sm:text-left">
              <img src={t.image} alt={t.name} className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl object-cover border-2 sm:border-4 border-yellow-100 shrink-0" />
              <div>
                <p className="text-gray-600 italic mb-3 sm:mb-4 leading-relaxed text-xs sm:text-sm">"{t.text}"</p>
                <p className="font-bold text-gray-900 text-sm sm:text-base">{t.name}</p>
                <p className="text-[10px] sm:text-xs text-yellow-600 font-medium uppercase tracking-wider">{t.ministry}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Shop;
