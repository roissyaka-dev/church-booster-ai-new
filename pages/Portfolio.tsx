
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Maximize2, X, Palette, Megaphone, Globe, Check } from 'lucide-react';
import { PORTFOLIO_IMAGES } from '../constants';

const Portfolio: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'logo' | 'affiche' | 'web'>('all');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Simulation de catégories basées sur l'index pour la démo
  const projects = PORTFOLIO_IMAGES.map((img, idx) => ({
    url: img,
    category: idx % 3 === 0 ? 'logo' : idx % 3 === 1 ? 'affiche' : 'web',
    title: idx % 3 === 0 ? 'Logo Ministère' : idx % 3 === 1 ? 'Affiche Culte' : 'App Mobile Église'
  }));

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);

  const categories = [
    { id: 'all', label: 'Tous les projets', icon: null },
    { id: 'logo', label: 'Logos', icon: <Palette size={16} /> },
    { id: 'affiche', label: 'Affiches', icon: <Megaphone size={16} /> },
    { id: 'web', label: 'Web & Apps', icon: <Globe size={16} /> },
  ];

  return (
    <div className="bg-white min-h-screen pb-20 animate-in fade-in duration-500">
      {/* Header */}
      <div className="bg-yellow-400 pt-20 pb-16 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2">
            <Link to="/" className="inline-flex items-center gap-2 text-black/60 hover:text-black font-bold text-sm mb-4 transition-colors">
              <ArrowLeft size={18} /> Retour au site
            </Link>
            <h1 className="text-4xl md:text-5xl font-black text-black">Notre Portfolio</h1>
            <p className="text-black/70 max-w-xl font-bold">
              Découvrez l'excellence visuelle au service de l'Évangile. Des centaines de ministères nous ont fait confiance.
            </p>
          </div>
          <Link to="/design" className="bg-black text-white px-8 py-4 rounded-full font-black shadow-xl hover:bg-white hover:text-black transition-all active:scale-95">
            Commander mon design
          </Link>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 -mt-8">
        <div className="bg-white p-2 rounded-full shadow-2xl border border-gray-100 flex flex-wrap gap-2 inline-flex">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id as any)}
              className={`px-6 py-3 rounded-full text-sm font-black transition-all flex items-center gap-2 ${
                filter === cat.id 
                  ? 'bg-yellow-400 text-black shadow-md' 
                  : 'text-gray-400 hover:bg-gray-50'
              }`}
            >
              {cat.icon}
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 mt-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProjects.map((project, idx) => (
            <div 
              key={idx} 
              className="group relative aspect-square rounded-[2.5rem] overflow-hidden cursor-pointer shadow-lg hover:shadow-yellow-200 transition-all duration-500 border border-gray-100"
              onClick={() => setSelectedImage(project.url)}
            >
              <img 
                src={project.url} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-6 text-center">
                <span className="text-[10px] font-black uppercase tracking-widest text-yellow-400 mb-2">{project.category}</span>
                <h3 className="text-white font-black text-lg mb-4">{project.title}</h3>
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-yellow-500 shadow-xl scale-50 group-hover:scale-100 transition-transform">
                  <Maximize2 size={24} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-40 bg-gray-50 rounded-[4rem] border-2 border-dashed border-gray-100">
            <p className="text-gray-400 font-bold italic">Aucun projet dans cette catégorie pour le moment.</p>
          </div>
        )}
      </div>

      {/* Lightbox */}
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

      {/* Footer CTA */}
      <div className="max-w-3xl mx-auto px-4 mt-24 text-center space-y-8">
        <h2 className="text-3xl font-black text-gray-900">Vous avez un projet en tête ?</h2>
        <p className="text-gray-500 text-lg">
          Que ce soit pour un nouveau logo, une affiche de convention ou une application mobile, notre équipe est prête à transformer votre vision en réalité.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/design" className="bg-yellow-400 text-black px-10 py-5 rounded-full font-black shadow-2xl shadow-yellow-200 hover:bg-black hover:text-white transition-all">
            Commander un Design
          </Link>
          <Link to="/web-app" className="bg-white border-2 border-gray-100 text-black px-10 py-5 rounded-full font-black hover:border-yellow-400 transition-all">
            Projet Web/Mobile
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
