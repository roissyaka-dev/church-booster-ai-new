
import React, { useState } from 'react';
import { Users, CreditCard, Clock, Plus, Package, Check, X, MessageSquare, AlertCircle, Newspaper, Trash2, Edit, ExternalLink, Image as ImageIcon, Film, Type as TypeIcon, Trash, ChevronUp, ChevronDown, List } from 'lucide-react';
import { Product, ServiceOrder, BlogArticle, ContentBlock } from '../types';

interface AdminDashboardProps {
  orders: ServiceOrder[];
  updateOrderStatus: (id: string, status: ServiceOrder['status']) => void;
  addProduct: (product: Product) => void;
  articles: BlogArticle[];
  addArticle: (article: BlogArticle) => void;
  updateArticle: (article: BlogArticle) => void;
  deleteArticle: (id: string) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  orders, updateOrderStatus, addProduct, articles, addArticle, updateArticle, deleteArticle 
}) => {
  const [activeTab, setActiveTab] = useState<'orders' | 'blog' | 'shop'>('orders');
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<ServiceOrder | null>(null);
  
  // Blog Content Blocks state
  const [blocks, setBlocks] = useState<ContentBlock[]>([]);
  
  // States for forms
  const [newProduct, setNewProduct] = useState({ name: '', price: '', image: '', link: '' });
  const [newArticle, setNewArticle] = useState<Partial<BlogArticle>>({ 
    title: '', excerpt: '', content: '', image: '', category: '', author: '' 
  });
  const [isEditingArticle, setIsEditingArticle] = useState(false);

  const stats = [
    { label: 'Commandes', value: orders.length, icon: <CreditCard className="text-blue-600" />, color: 'bg-blue-100' },
    { label: 'Blog Articles', value: articles.length, icon: <Newspaper className="text-purple-600" />, color: 'bg-purple-100' },
    { label: 'Terminées', value: orders.filter(o => o.status === 'Terminé').length, icon: <Check className="text-green-600" />, color: 'bg-green-100' },
  ];

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.price) return;
    const product: Product = {
      id: Date.now().toString(),
      name: newProduct.name,
      price: newProduct.price,
      image: newProduct.image || 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=400',
      link: newProduct.link || '#'
    };
    addProduct(product);
    setShowAddForm(false);
    setNewProduct({ name: '', price: '', image: '', link: '' });
  };

  const handleSaveArticle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newArticle.title) return;

    const joinedContent = blocks
      .map(b => {
        if (b.type === 'text') return b.value;
        if (b.type === 'link') return `[${b.value}](${b.meta})`;
        if (b.type === 'image') return `[Image: ${b.value}]`;
        if (b.type === 'video') return `[Vidéo: ${b.value}]`;
        return '';
      })
      .join('\n\n');

    const articleData: BlogArticle = {
      id: newArticle.id || Date.now().toString(),
      title: newArticle.title || '',
      excerpt: newArticle.excerpt || '',
      category: newArticle.category || 'Général',
      author: newArticle.author || 'Admin',
      image: newArticle.image || 'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&q=80&w=800',
      date: newArticle.date || new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }),
      content: joinedContent,
      blocks: blocks
    };

    if (isEditingArticle) {
      updateArticle(articleData);
    } else {
      addArticle(articleData);
    }

    resetArticleForm();
  };

  const resetArticleForm = () => {
    setShowAddForm(false);
    setIsEditingArticle(false);
    setNewArticle({ title: '', excerpt: '', content: '', image: '', category: '', author: '' });
    setBlocks([]);
  };

  const startEditArticle = (article: BlogArticle) => {
    setIsEditingArticle(true);
    setNewArticle(article);
    setBlocks(article.blocks || [{ type: 'text', value: article.content }]);
    setShowAddForm(true);
    setActiveTab('blog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addBlock = (type: ContentBlock['type']) => {
    setBlocks([...blocks, { type, value: '', meta: '' }]);
  };

  const updateBlock = (index: number, value: string, meta?: string) => {
    const newBlocks = [...blocks];
    newBlocks[index] = { ...newBlocks[index], value, meta };
    setBlocks(newBlocks);
  };

  const removeBlock = (index: number) => {
    setBlocks(blocks.filter((_, i) => i !== index));
  };

  const moveBlock = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === blocks.length - 1) return;
    const newBlocks = [...blocks];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    [newBlocks[index], newBlocks[targetIndex]] = [newBlocks[targetIndex], newBlocks[index]];
    setBlocks(newBlocks);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">Espace Administration</h1>
          <p className="text-gray-500">Gérez les demandes, les produits et le contenu du blog.</p>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <button 
            onClick={() => { 
              if (showAddForm) resetArticleForm();
              else setShowAddForm(true);
            }}
            className="flex-1 sm:flex-none bg-yellow-400 hover:bg-black text-black hover:text-yellow-400 px-6 py-3 rounded-full font-bold shadow-lg flex items-center justify-center gap-2 transition-all active:scale-95"
          >
            {showAddForm ? <X size={18} /> : <Plus size={18} />}
            {showAddForm ? "Annuler" : `Ajouter ${activeTab === 'blog' ? 'un article' : 'un produit'}`}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((s, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className={`w-14 h-14 ${s.color} rounded-2xl flex items-center justify-center shadow-inner`}>
              {s.icon}
            </div>
            <div>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">{s.label}</p>
              <p className="text-3xl font-black text-gray-900">{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Tab Navigation */}
      <div className="flex p-1 bg-gray-100 rounded-2xl w-full max-w-md mx-auto sm:mx-0">
        <button 
          onClick={() => { setActiveTab('orders'); setShowAddForm(false); }}
          className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'orders' ? 'bg-white text-yellow-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
        >
          Commandes
        </button>
        <button 
          onClick={() => { setActiveTab('blog'); setShowAddForm(false); }}
          className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'blog' ? 'bg-white text-yellow-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
        >
          Gestion Blog
        </button>
        <button 
          onClick={() => { setActiveTab('shop'); setShowAddForm(false); }}
          className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === 'shop' ? 'bg-white text-yellow-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
        >
          Boutique
        </button>
      </div>

      {/* Forms Section */}
      {showAddForm && (
        <div className="bg-white p-8 rounded-[2.5rem] border-2 border-yellow-400 shadow-2xl animate-in slide-in-from-top-4 duration-300">
          <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            {activeTab === 'blog' ? <Newspaper className="text-yellow-500" /> : <Package className="text-yellow-500" />}
            {activeTab === 'blog' ? (isEditingArticle ? "Modifier l'article" : "Publier un nouvel article sur le blog") : "Ajouter un nouvel article en boutique"}
          </h2>
          
          {activeTab === 'blog' ? (
            <form onSubmit={handleSaveArticle} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                   <label className="text-[10px] font-black uppercase text-gray-400 px-2">Titre de l'article</label>
                   <input required placeholder="Titre..." className="w-full px-4 py-3 rounded-2xl bg-gray-50 border-none ring-1 ring-gray-200 focus:ring-2 focus:ring-yellow-400 outline-none text-black" value={newArticle.title} onChange={e => setNewArticle({...newArticle, title: e.target.value})} />
                </div>
                <div className="space-y-1">
                   <label className="text-[10px] font-black uppercase text-gray-400 px-2">Catégorie</label>
                   <input required placeholder="Récit Biblique, Conseils..." className="w-full px-4 py-3 rounded-2xl bg-gray-50 border-none ring-1 ring-gray-200 focus:ring-2 focus:ring-yellow-400 outline-none text-black" value={newArticle.category} onChange={e => setNewArticle({...newArticle, category: e.target.value})} />
                </div>
                <div className="space-y-1">
                   <label className="text-[10px] font-black uppercase text-gray-400 px-2">Auteur</label>
                   <input required placeholder="Nom de l'auteur..." className="w-full px-4 py-3 rounded-2xl bg-gray-50 border-none ring-1 ring-gray-200 focus:ring-2 focus:ring-yellow-400 outline-none text-black" value={newArticle.author} onChange={e => setNewArticle({...newArticle, author: e.target.value})} />
                </div>
                <div className="space-y-1">
                   <label className="text-[10px] font-black uppercase text-gray-400 px-2">Lien de l'image de couverture</label>
                   <input placeholder="URL de l'image..." className="w-full px-4 py-3 rounded-2xl bg-gray-50 border-none ring-1 ring-gray-200 focus:ring-2 focus:ring-yellow-400 outline-none text-black" value={newArticle.image} onChange={e => setNewArticle({...newArticle, image: e.target.value})} />
                </div>
              </div>
              
              <div className="space-y-1">
                <label className="text-[10px] font-black uppercase text-gray-400 px-2">Résumé court (Excerpt)</label>
                <textarea required placeholder="Résumé de l'article..." className="w-full px-4 py-3 rounded-2xl bg-gray-50 border-none ring-1 ring-gray-200 focus:ring-2 focus:ring-yellow-400 outline-none text-black h-20" value={newArticle.excerpt} onChange={e => setNewArticle({...newArticle, excerpt: e.target.value})} />
              </div>

              {/* Block Editor with BLACK AND YELLOW ICONS */}
              <div className="space-y-4 border-t pt-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-gray-700">Contenu de la Rédaction</h3>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => addBlock('text')} className="p-3 bg-black text-yellow-400 hover:bg-yellow-400 hover:text-black rounded-xl transition-all shadow-md" title="Ajouter Texte">
                      <TypeIcon size={20} />
                    </button>
                    <button type="button" onClick={() => addBlock('image')} className="p-3 bg-black text-yellow-400 hover:bg-yellow-400 hover:text-black rounded-xl transition-all shadow-md" title="Ajouter Image">
                      <ImageIcon size={20} />
                    </button>
                    <button type="button" onClick={() => addBlock('video')} className="p-3 bg-black text-yellow-400 hover:bg-yellow-400 hover:text-black rounded-xl transition-all shadow-md" title="Ajouter Vidéo">
                      <Film size={20} />
                    </button>
                    <button type="button" onClick={() => addBlock('link')} className="p-3 bg-black text-yellow-400 hover:bg-yellow-400 hover:text-black rounded-xl transition-all shadow-md" title="Ajouter Lien">
                      <ExternalLink size={20} />
                    </button>
                  </div>
                </div>

                <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                  {blocks.length === 0 && (
                    <div className="text-center py-10 border-2 border-dashed border-gray-100 rounded-3xl text-gray-400 italic">
                      Commencez à ajouter des blocs pour votre article.
                    </div>
                  )}
                  {blocks.map((block, idx) => (
                    <div key={idx} className="group relative bg-gray-50 p-6 rounded-3xl border border-gray-100 hover:border-yellow-200 transition-all">
                      <div className="absolute -left-3 top-1/2 -translate-y-1/2 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                        <button type="button" onClick={() => moveBlock(idx, 'up')} className="bg-white p-1 rounded-full shadow-md hover:text-yellow-500"><ChevronUp size={14}/></button>
                        <button type="button" onClick={() => moveBlock(idx, 'down')} className="bg-white p-1 rounded-full shadow-md hover:text-yellow-500"><ChevronDown size={14}/></button>
                      </div>
                      
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-[10px] font-black uppercase text-black bg-yellow-400 px-2 py-0.5 rounded-full">{block.type}</span>
                        <button type="button" onClick={() => removeBlock(idx)} className="text-gray-300 hover:text-red-500 transition-colors"><Trash size={16} /></button>
                      </div>

                      {block.type === 'text' && (
                        <textarea 
                          placeholder="Votre texte ici..." 
                          className="w-full bg-transparent border-none focus:ring-0 text-gray-800 text-sm h-24 resize-none" 
                          value={block.value} 
                          onChange={e => updateBlock(idx, e.target.value, block.meta)} 
                        />
                      )}
                      
                      {block.type === 'image' && (
                        <div className="space-y-2">
                          <input placeholder="URL de l'image..." className="w-full bg-white px-3 py-2 rounded-xl text-xs border border-gray-200 outline-none focus:ring-1 focus:ring-yellow-400" value={block.value} onChange={e => updateBlock(idx, e.target.value, block.meta)} />
                          <input placeholder="Légende (Optionnel)..." className="w-full bg-white px-3 py-2 rounded-xl text-xs border border-gray-200 outline-none focus:ring-1 focus:ring-yellow-400" value={block.meta || ''} onChange={e => updateBlock(idx, block.value, e.target.value)} />
                        </div>
                      )}

                      {block.type === 'video' && (
                        <input placeholder="URL Vidéo (Youtube, etc)..." className="w-full bg-white px-3 py-2 rounded-xl text-xs border border-gray-200 outline-none focus:ring-1 focus:ring-yellow-400" value={block.value} onChange={e => updateBlock(idx, e.target.value, block.meta)} />
                      )}

                      {block.type === 'link' && (
                        <div className="grid grid-cols-2 gap-2">
                          <input placeholder="Texte du lien..." className="w-full bg-white px-3 py-2 rounded-xl text-xs border border-gray-200 outline-none focus:ring-1 focus:ring-yellow-400" value={block.value} onChange={e => updateBlock(idx, e.target.value, block.meta)} />
                          <input placeholder="URL (https://...)..." className="w-full bg-white px-3 py-2 rounded-xl text-xs border border-gray-200 outline-none focus:ring-1 focus:ring-yellow-400" value={block.meta || ''} onChange={e => updateBlock(idx, block.value, e.target.value)} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <button type="submit" className="w-full bg-black text-yellow-400 font-black py-5 rounded-[2rem] shadow-xl hover:bg-yellow-400 hover:text-black transition-all uppercase tracking-widest text-sm">
                {isEditingArticle ? "Enregistrer les modifications" : "Publier l'article maintenant"}
              </button>
            </form>
          ) : (
            <form onSubmit={handleAddProduct} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <input required placeholder="Nom du produit" className="w-full px-4 py-3 rounded-2xl bg-gray-50 border-none ring-1 ring-gray-200 focus:ring-2 focus:ring-yellow-400 outline-none text-black" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} />
              <input required placeholder="Prix ($ ou FCFA)" className="w-full px-4 py-3 rounded-2xl bg-gray-50 border-none ring-1 ring-gray-200 focus:ring-2 focus:ring-yellow-400 outline-none text-black" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} />
              <input placeholder="Lien de l'image" className="w-full px-4 py-3 rounded-2xl bg-gray-50 border-none ring-1 ring-gray-200 focus:ring-2 focus:ring-yellow-400 outline-none text-black" value={newProduct.image} onChange={e => setNewProduct({...newProduct, image: e.target.value})} />
              <input required placeholder="Lien d'achat (URL)" className="w-full px-4 py-3 rounded-2xl bg-gray-50 border-none ring-1 ring-gray-200 focus:ring-2 focus:ring-yellow-400 outline-none text-black" value={newProduct.link} onChange={e => setNewProduct({...newProduct, link: e.target.value})} />
              <button type="submit" className="lg:col-span-4 bg-yellow-400 text-white font-bold py-4 rounded-2xl shadow-lg hover:bg-yellow-500 transition-all">Enregistrer le produit</button>
            </form>
          )}
        </div>
      )}

      {/* Main Content Area */}
      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
        {activeTab === 'orders' ? (
          <>
            <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
              <h2 className="font-bold text-gray-800 flex items-center gap-2">
                <CreditCard size={18} className="text-yellow-500" /> Commandes Reçues
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50 text-[10px] font-black text-gray-400 uppercase tracking-widest px-6">
                    <th className="px-6 py-4">Date / ID</th>
                    <th className="px-6 py-4">Service</th>
                    <th className="px-6 py-4">Client</th>
                    <th className="px-6 py-4">Statut</th>
                    <th className="px-6 py-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 text-xs sm:text-sm">
                  {orders.map(o => (
                    <tr 
                      key={o.id} 
                      className="hover:bg-yellow-50/30 cursor-pointer transition-colors"
                      onClick={() => setSelectedOrder(o)}
                    >
                      <td className="px-6 py-4">
                        <p className="font-bold">{o.date}</p>
                        <p className="text-[10px] text-gray-400">#{o.id}</p>
                      </td>
                      <td className="px-6 py-4"><span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded-md font-bold">{o.type}</span></td>
                      <td className="px-6 py-4 italic text-gray-500 truncate max-w-[150px]">{o.details.whatsapp || o.details.ministry || "N/A"}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${o.status === 'Terminé' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                          {o.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center gap-2" onClick={e => e.stopPropagation()}>
                          <button onClick={() => updateOrderStatus(o.id, 'En cours')} className="p-2 text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100" title="En cours"><Clock size={16} /></button>
                          <button onClick={() => updateOrderStatus(o.id, 'Terminé')} className="p-2 text-green-600 bg-green-50 rounded-lg hover:bg-green-100" title="Terminer"><Check size={16} /></button>
                          <button onClick={() => setSelectedOrder(o)} className="p-2 text-gray-600 bg-gray-50 rounded-lg hover:bg-gray-100" title="Détails"><List size={16} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {orders.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-20 text-center text-gray-400 italic">Aucune commande enregistrée.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        ) : activeTab === 'blog' ? (
          <>
            <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
              <h2 className="font-bold text-gray-800 flex items-center gap-2">
                <Newspaper size={18} className="text-yellow-500" /> Gestion des Articles
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50 text-[10px] font-black text-gray-400 uppercase tracking-widest px-6">
                    <th className="px-6 py-4">Article</th>
                    <th className="px-6 py-4">Auteur / Date</th>
                    <th className="px-6 py-4">Catégorie</th>
                    <th className="px-6 py-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {articles.map(a => (
                    <tr key={a.id} className="hover:bg-yellow-50/30">
                      <td className="px-6 py-4 flex items-center gap-3">
                        <img src={a.image} className="w-10 h-10 rounded-lg object-cover" />
                        <p className="font-bold text-gray-800 text-sm">{a.title}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-xs font-bold text-gray-700">{a.author}</p>
                        <p className="text-[10px] text-gray-400">{a.date}</p>
                      </td>
                      <td className="px-6 py-4"><span className="text-[10px] font-black text-purple-600 bg-purple-50 px-2 py-1 rounded-md">{a.category}</span></td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center gap-2">
                          <button onClick={() => startEditArticle(a)} className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors" title="Modifier"><Edit size={18} /></button>
                          <button onClick={() => deleteArticle(a.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Supprimer"><Trash2 size={18} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <div className="p-20 text-center text-gray-400 italic">Boutique en cours de développement...</div>
        )}
      </div>

      {/* Order Details Modal - SHOW ALL DETAILS */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="bg-white rounded-[3rem] w-full max-w-2xl max-h-[90vh] overflow-y-auto p-10 shadow-2xl relative border-4 border-yellow-400">
            <button 
              onClick={() => setSelectedOrder(null)} 
              className="absolute top-8 right-8 p-3 bg-gray-100 hover:bg-red-500 hover:text-white rounded-full transition-all"
            >
              <X size={24} />
            </button>
            
            <div className="space-y-8">
              <div className="border-b pb-6">
                <span className="bg-yellow-400 text-black px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest">{selectedOrder.type}</span>
                <h2 className="text-3xl font-black text-gray-900 mt-4">Détails du Formulaire</h2>
                <p className="text-gray-400 font-bold mt-1">ID: #{selectedOrder.id} • {selectedOrder.date}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {Object.entries(selectedOrder.details).map(([key, value]) => {
                  if (key === 'platforms' && Array.isArray(value)) return null;
                  if (typeof value === 'object' && value !== null) return null;
                  
                  return (
                    <div key={key} className="space-y-1">
                      <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">{key.replace(/([A-Z])/g, ' $1')}</label>
                      <div className="text-gray-900 font-bold bg-gray-50 px-4 py-3 rounded-2xl border border-gray-100 min-h-[48px] break-words">
                        {String(value)}
                      </div>
                    </div>
                  );
                })}
              </div>

              {selectedOrder.details.platforms && Array.isArray(selectedOrder.details.platforms) && (
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Plateformes</label>
                  <div className="flex flex-wrap gap-2">
                    {selectedOrder.details.platforms.map((p: string) => (
                      <span key={p} className="bg-black text-yellow-400 px-4 py-2 rounded-xl font-black text-xs uppercase border border-yellow-400">{p}</span>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-8 border-t flex flex-col sm:flex-row gap-4">
                <a 
                  href={`https://wa.me/${selectedOrder.details.whatsapp?.replace(/\+/g, '').replace(/\s/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-yellow-400 hover:bg-black text-black hover:text-yellow-400 font-black py-4 rounded-full text-center transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2"
                >
                  Ouvrir WhatsApp <MessageSquare size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
