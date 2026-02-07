
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Megaphone, Palette, Globe, BookOpen, Check, ArrowRight, Zap, Target, Users } from 'lucide-react';

const Solutions: React.FC = () => {
  const solutionsList = [
    {
      id: 'boost',
      title: 'Boost Visibilité Réseaux Sociaux',
      icon: <Megaphone size={40} />,
      color: 'bg-yellow-400',
      description: "Maximisez la portée de vos enseignements. Nous utilisons des outils publicitaires avancés pour cibler les âmes qui ont besoin de votre message sur Facebook, Instagram et TikTok.",
      features: ['Ciblage démographique précis', 'Optimisation du budget publicitaire', 'Rapports de performance mensuels', 'Augmentation de l\'engagement'],
      link: '/boost'
    },
    {
      id: 'design',
      title: 'Création Logo et Affiche',
      icon: <Palette size={40} />,
      color: 'bg-orange-500',
      description: "Une image qui reflète l'onction. Nos graphistes créent des logos mémorables et des affiches percutantes pour tous vos événements spirituels (Conventions, Séminaires, Concerts).",
      features: ['Designs 100% originaux', 'Qualité HD & 4K', 'Retouches illimitées', 'Livraison rapide en 24h'],
      link: '/design'
    },
    {
      id: 'web',
      title: 'Site Web et App Mobile Église',
      icon: <Globe size={40} />,
      color: 'bg-blue-600',
      description: "Étendez votre église au-delà des murs physiques. Nous développons des plateformes interactives avec streaming live, dons en ligne et gestion des membres.",
      features: ['Streaming vidéo intégré', 'Système de don sécurisé', 'Notifications push pour les fidèles', 'Hébergement haute performance'],
      link: '/web-app'
    },
    {
      id: 'shop',
      title: 'Produits Digitaux et Formations',
      icon: <BookOpen size={40} />,
      color: 'bg-purple-600',
      description: "Formez vos équipes de communication. Accédez à nos e-books, cours vidéos et templates Canva prêts à l'emploi pour une autonomie totale.",
      features: ['Cours vidéos étape par étape', 'Templates modifiables', 'Guides stratégiques PDF', 'Accès à vie aux mises à jour'],
      link: '/shop'
    }
  ];

  return (
    <div className="bg-white min-h-screen pb-20 animate-in fade-in duration-500">
      {/* Header - Plus compact et sans rognage sur les conteneurs */}
      <div className="bg-gray-900 text-white pt-12 pb-16 px-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl -mr-48 -mt-48" />
        <div className="max-w-7xl mx-auto space-y-4 relative z-10">
          <Link to="/" className="inline-flex items-center gap-2 text-white/50 hover:text-yellow-400 font-bold text-sm mb-2 transition-colors">
            <ArrowLeft size={18} /> Retour au site
          </Link>
          <h1 className="text-4xl md:text-5xl font-black leading-tight">Nos Solutions <br/><span className="text-yellow-400">Digitales</span></h1>
          <p className="text-white/60 text-lg max-w-xl font-medium leading-relaxed">
            Propulsez votre ministère avec nos services experts.
          </p>
        </div>
      </div>

      {/* Solutions Cards - Pas de marge négative pour éviter le rognage */}
      <div className="max-w-7xl mx-auto px-4 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {solutionsList.map((sol) => (
            <div key={sol.id} className="bg-white rounded-[3rem] p-8 md:p-10 shadow-xl border border-gray-100 hover:border-yellow-400 transition-all group flex flex-col h-full">
              <div className={`w-16 h-16 ${sol.color} rounded-[1.5rem] flex items-center justify-center text-white mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                {React.cloneElement(sol.icon as React.ReactElement<any>, { size: 32 })}
              </div>
              <h2 className="text-2xl font-black text-gray-900 mb-4">{sol.title}</h2>
              <p className="text-gray-500 text-base leading-relaxed mb-6 flex-1">
                {sol.description}
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
                {sol.features.map((f, i) => (
                  <div key={i} className="flex items-center gap-2 font-bold text-gray-700 text-xs">
                    <div className="w-5 h-5 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center shrink-0">
                      <Check size={12} />
                    </div>
                    {f}
                  </div>
                ))}
              </div>

              <Link 
                to={sol.link} 
                className="w-full bg-black text-white py-4 rounded-full font-black text-center flex items-center justify-center gap-3 hover:bg-yellow-400 hover:text-black transition-all shadow-xl"
              >
                Accéder à cette solution <ArrowRight size={18} />
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-4 mt-24">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-sm font-black text-yellow-600 uppercase tracking-[0.3em]">L'Engagement Church Booster</h2>
          <h3 className="text-3xl font-black text-gray-900">Pourquoi choisir nos solutions ?</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { 
              title: 'Expertise Chrétienne', 
              desc: 'Nous comprenons le langage et les codes du ministère car nous servons aussi à l\'église.', 
              icon: <Target className="text-yellow-500" /> 
            },
            { 
              title: 'Technologie de Pointe', 
              desc: 'Nous utilisons l\'intelligence artificielle pour optimiser vos coûts et multiplier votre impact.', 
              icon: <Zap className="text-yellow-500" /> 
            },
            { 
              title: 'Accompagnement', 
              desc: 'Une équipe support disponible sur WhatsApp pour vous guider à chaque étape.', 
              icon: <Users className="text-yellow-500" /> 
            }
          ].map((item, i) => (
            <div key={i} className="text-center space-y-4 p-8 bg-gray-50 rounded-[3rem]">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto shadow-sm">
                {item.icon}
              </div>
              <h4 className="text-xl font-black text-gray-900">{item.title}</h4>
              <p className="text-gray-500 leading-relaxed font-medium text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Solutions;
