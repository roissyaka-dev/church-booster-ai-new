
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BlogArticle } from '../types';
import { ArrowRight, Clock, User, Tag, ChevronLeft, ChevronRight } from 'lucide-react';

interface BlogProps {
  articles: BlogArticle[];
}

const Blog: React.FC<BlogProps> = ({ articles }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const recentArticles = articles.slice(0, 4);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % recentArticles.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [recentArticles.length]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-16 animate-in fade-in duration-500">
      {/* Page Title */}
      <section className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-black text-gray-900">Eglise, Impact & <span className="text-yellow-500">Sagesse</span></h1>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Découvrez des récits bibliques inspirants, des conseils pour votre marche avec Dieu et des stratégies pour étendre le Royaume de Dieu partout dans le monde.
        </p>
      </section>

      {/* Recent Articles Slider */}
      {recentArticles.length > 0 && (
        <section className="relative">
          <div className="flex justify-between items-center mb-6 px-2">
            <h2 className="text-2xl font-bold text-gray-800">A la une</h2>
            <div className="flex gap-2">
              <button 
                onClick={() => setCurrentSlide(prev => (prev - 1 + recentArticles.length) % recentArticles.length)}
                className="p-2 rounded-full bg-white border border-gray-100 hover:bg-yellow-50 text-gray-400 hover:text-yellow-600 transition-colors"
              >
                <ChevronLeft size={20} />
              </button>
              <button 
                onClick={() => setCurrentSlide(prev => (prev + 1) % recentArticles.length)}
                className="p-2 rounded-full bg-white border border-gray-100 hover:bg-yellow-50 text-gray-400 hover:text-yellow-600 transition-colors"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div className="relative h-[400px] md:h-[500px] rounded-[3rem] overflow-hidden shadow-2xl bg-gray-100">
            <div 
              className="flex h-full transition-transform duration-1000 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {recentArticles.map((article) => (
                <div key={article.id} className="min-w-full h-full relative group">
                  <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex items-end p-8 md:p-16">
                    <div className="max-w-3xl space-y-4">
                      <span className="bg-yellow-400 text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest">
                        {article.category}
                      </span>
                      <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">
                        {article.title}
                      </h2>
                      <p className="text-gray-300 text-sm md:text-lg line-clamp-2">
                        {article.excerpt}
                      </p>
                      <Link 
                        to={`/blog/${article.id}`} 
                        className="inline-flex items-center gap-2 bg-white text-gray-900 px-8 py-3 rounded-full font-black hover:bg-yellow-400 hover:text-white transition-all transform active:scale-95"
                      >
                        Découvrir <ArrowRight size={18} />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Articles Gallery */}
      <section className="space-y-8">
        <div className="border-b border-gray-100 pb-4">
          <h2 className="text-2xl font-bold text-gray-800">Toutes les ressources spirituelles</h2>
        </div>
        
        {articles.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 rounded-[3rem] border border-dashed border-gray-200">
            <p className="text-gray-400 italic">De nouveaux articles seront bientôt publiés. Restez connectés !</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <Link 
                key={article.id} 
                to={`/blog/${article.id}`}
                className="group flex flex-col bg-white rounded-[2.5rem] overflow-hidden border border-gray-100 hover:shadow-2xl hover:shadow-yellow-100 transition-all duration-500"
              >
                <div className="aspect-video overflow-hidden relative">
                  <img 
                    src={article.image} 
                    alt={article.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black text-yellow-600 uppercase tracking-widest shadow-sm">
                      {article.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-8 flex-1 flex flex-col space-y-4">
                  <div className="flex items-center gap-4 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                    <span className="flex items-center gap-1"><Clock size={12} /> {article.date}</span>
                    <span className="flex items-center gap-1"><User size={12} /> {article.author}</span>
                  </div>
                  
                  <h3 className="text-xl font-black text-gray-900 group-hover:text-yellow-600 transition-colors leading-snug">
                    {article.title}
                  </h3>
                  
                  <p className="text-gray-500 text-sm line-clamp-3 leading-relaxed">
                    {article.excerpt}
                  </p>
                  
                  <div className="pt-4 mt-auto">
                    <span className="text-yellow-600 font-black text-xs uppercase tracking-widest flex items-center gap-2 group-hover:gap-4 transition-all">
                      Lire la suite <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Blog;
