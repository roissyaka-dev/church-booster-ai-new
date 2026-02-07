
import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { BlogArticle, UserProfile, UserRole, BlogComment } from '../types';
import { ArrowLeft, Clock, User, Heart, MessageSquare, Share2, Facebook, Send, Mail, Edit, Trash2, Check, X, PlayCircle, ExternalLink } from 'lucide-react';
import { db } from '../firebaseConfig';
import { collection, addDoc, onSnapshot, query, orderBy, serverTimestamp, doc, updateDoc, deleteDoc, setDoc } from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';

interface ArticleDetailProps {
  articles: BlogArticle[];
  user: UserProfile;
}

const ArticleDetail: React.FC<ArticleDetailProps> = ({ articles, user }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user: firebaseUser } = useAuth();
  const article = articles.find(a => a.id === id);

  const [likesCount, setLikesCount] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [comments, setComments] = useState<BlogComment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');

  // Firestore Listeners
  useEffect(() => {
    if (!id) return;

    // 1. Comments Listener
    const commentsRef = collection(db, 'blog', id, 'comments');
    const unsubscribeComments = onSnapshot(commentsRef, (snapshot) => {
      const docs = snapshot.docs.map(d => ({ ...d.data(), id: d.id } as BlogComment));
      // Sort by timestamp (Firestore serverTimestamp)
      const sorted = [...docs].sort((a, b) => {
        const tA = a.timestamp?.seconds || 0;
        const tB = b.timestamp?.seconds || 0;
        return tB - tA;
      });
      setComments(sorted);
    }, (err) => console.error("Comments listener error:", err));

    // 2. Likes Listener
    const likesRef = collection(db, 'blog', id, 'likes');
    const unsubscribeLikes = onSnapshot(likesRef, (snapshot) => {
      setLikesCount(snapshot.size);
      if (firebaseUser) {
        setIsLiked(snapshot.docs.some(d => d.id === firebaseUser.uid));
      }
    });

    return () => {
      unsubscribeComments();
      unsubscribeLikes();
    };
  }, [id, firebaseUser]);

  if (!article) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <p className="text-gray-500 font-bold">Article introuvable.</p>
        <Link to="/blog" className="bg-yellow-400 text-white px-6 py-2 rounded-full font-bold">Retour au blog</Link>
      </div>
    );
  }

  const handleLike = async () => {
    if (!firebaseUser || !id) return;
    const likeDocRef = doc(db, 'blog', id, 'likes', firebaseUser.uid);
    if (isLiked) {
      await deleteDoc(likeDocRef);
    } else {
      await setDoc(likeDocRef, { timestamp: serverTimestamp() });
    }
  };

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !firebaseUser || !id) return;

    await addDoc(collection(db, 'blog', id, 'comments'), {
      userId: firebaseUser.uid,
      userName: user.name,
      text: newComment,
      date: new Date().toLocaleDateString('fr-FR'),
      timestamp: serverTimestamp()
    });
    setNewComment('');
  };

  const handleDeleteComment = async (commentId: string) => {
    if (window.confirm('Voulez-vous vraiment supprimer ce commentaire ?') && id) {
      await deleteDoc(doc(db, 'blog', id, 'comments', commentId));
    }
  };

  const startEditing = (comment: BlogComment) => {
    setEditingId(comment.id);
    setEditValue(comment.text);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditValue('');
  };

  const handleUpdateComment = async (commentId: string) => {
    if (!editValue.trim() || !id) return;
    await updateDoc(doc(db, 'blog', id, 'comments', commentId), {
      text: editValue
    });
    setEditingId(null);
    setEditValue('');
  };

  const canManageComment = (comment: BlogComment) => {
    return (firebaseUser && comment.userId === firebaseUser.uid) || user.role === UserRole.ADMIN;
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Hero Header */}
      <div className="relative h-[40vh] md:h-[60vh] w-full">
        <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-black/20 to-transparent" />
        <div className="absolute top-8 left-8">
          <button
            onClick={() => navigate('/blog')}
            className="p-3 bg-white/90 backdrop-blur-md rounded-full shadow-lg hover:bg-yellow-400 hover:text-white transition-all text-gray-800"
          >
            <ArrowLeft size={24} />
          </button>
        </div>
      </div>

      {/* Content Container */}
      <div className="max-w-4xl mx-auto px-4 -mt-32 relative z-10 pb-20">
        <div className="bg-white rounded-[3rem] shadow-2xl p-8 md:p-16 border border-gray-100">
          <div className="flex flex-wrap items-center gap-6 mb-8 text-[11px] font-black text-gray-400 uppercase tracking-widest">
            <span className="bg-yellow-50 text-yellow-600 px-4 py-1 rounded-full">{article.category}</span>
            <span className="flex items-center gap-1.5"><Clock size={14} /> {article.date}</span>
            <span className="flex items-center gap-1.5"><User size={14} /> {article.author}</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-black text-gray-900 mb-10 leading-tight">
            {article.title}
          </h1>

          <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed space-y-8">
            <p className="text-xl font-medium text-gray-800 italic border-l-4 border-yellow-400 pl-6 py-2">
              {article.excerpt}
            </p>

            <div className="content-rendered space-y-8">
              {article.blocks && article.blocks.length > 0 ? (
                article.blocks.map((block, idx) => {
                  switch (block.type) {
                    case 'text':
                      return (
                        <div key={idx} className="whitespace-pre-line text-gray-700 leading-8">
                          {block.value}
                        </div>
                      );
                    case 'image':
                      return (
                        <figure key={idx} className="my-10">
                          <img src={block.value} alt={block.meta || 'Image article'} className="w-full rounded-[2rem] shadow-xl" />
                          {block.meta && <figcaption className="text-center text-xs text-gray-400 mt-4 italic font-bold uppercase tracking-wider">{block.meta}</figcaption>}
                        </figure>
                      );
                    case 'video':
                      return (
                        <div key={idx} className="aspect-video w-full rounded-[2rem] overflow-hidden shadow-2xl bg-black flex items-center justify-center relative group">
                          <a href={block.value} target="_blank" rel="noopener noreferrer" className="absolute inset-0 flex items-center justify-center">
                            <PlayCircle size={80} className="text-yellow-400 opacity-80 group-hover:scale-110 group-hover:opacity-100 transition-all shadow-xl rounded-full bg-white/10 backdrop-blur-sm" />
                          </a>
                          <span className="absolute bottom-4 left-6 text-white/50 text-[10px] font-black uppercase tracking-widest">Regarder la vidéo</span>
                        </div>
                      );
                    case 'link':
                      return (
                        <div key={idx} className="my-6">
                          <a
                            href={block.meta}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 bg-yellow-50 text-yellow-700 px-8 py-4 rounded-2xl font-black border border-yellow-100 hover:bg-yellow-400 hover:text-white transition-all shadow-md group"
                          >
                            {block.value} <ExternalLink size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                          </a>
                        </div>
                      );
                    default:
                      return null;
                  }
                })
              ) : (
                <div className="whitespace-pre-line text-gray-700 leading-8">
                  {article.content}
                </div>
              )}
            </div>

            <p className="mt-8 pt-8 border-t border-gray-50 italic text-gray-400">
              Que ce message soit une source de bénédiction pour votre vie et votre communauté. N'oubliez pas que Dieu est avec vous dans chaque étape de votre parcours.
            </p>
          </div>

          {/* Interaction Bar */}
          <div className="mt-16 pt-10 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-8">
              <button
                onClick={handleLike}
                className={`flex items-center gap-2 font-bold transition-all ${isLiked ? 'text-red-500 scale-110' : 'text-gray-400 hover:text-red-400'}`}
              >
                <Heart size={24} fill={isLiked ? "currentColor" : "none"} />
                <span>{likesCount}</span>
              </button>
              <div className="flex items-center gap-2 text-gray-400 font-bold">
                <MessageSquare size={24} />
                <span>{comments.length}</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                <Share2 size={16} /> Partager
              </span>
              <button className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-all shadow-md active:scale-90">
                <Facebook size={18} />
              </button>
              <button className="w-10 h-10 bg-green-500 text-white rounded-full flex items-center justify-center hover:bg-green-600 transition-all shadow-md active:scale-90">
                <Send size={18} className="rotate-45" />
              </button>
              <button className="w-10 h-10 bg-gray-100 text-gray-600 rounded-full flex items-center justify-center hover:bg-yellow-400 hover:text-white transition-all shadow-md active:scale-90">
                <Mail size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Comments Section */}
        <div className="mt-12 bg-white rounded-[2.5rem] shadow-xl p-8 md:p-12 border border-gray-50">
          <h2 className="text-2xl font-black text-gray-900 mb-8">Partages fraternels ({comments.length})</h2>

          <form onSubmit={handleAddComment} className="mb-10">
            <div className="relative">
              <textarea
                rows={3}
                placeholder="Laissez un mot d'encouragement..."
                className="w-full p-6 bg-gray-50 rounded-[1.5rem] border-none focus:ring-2 focus:ring-yellow-400 outline-none text-black text-sm"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
              />
              <button
                type="submit"
                className="absolute bottom-4 right-4 bg-yellow-400 text-white px-6 py-2 rounded-full font-bold hover:bg-yellow-500 transition-all shadow-lg active:scale-95"
              >
                Publier
              </button>
            </div>
          </form>

          <div className="space-y-8">
            {comments.map((comment) => (
              <div key={comment.id} className="flex gap-4 group">
                <div className="w-12 h-12 rounded-2xl bg-yellow-100 flex items-center justify-center font-black text-yellow-600 shrink-0">
                  {comment.userName[0]}
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-gray-900">
                      {(firebaseUser && comment.userId === firebaseUser.uid) ? 'Vous' : comment.userName}
                      {user.role === UserRole.ADMIN && (firebaseUser && comment.userId !== firebaseUser.uid) && (
                        <span className="ml-2 text-[9px] bg-gray-100 text-gray-400 px-2 py-0.5 rounded-full font-black uppercase">Fidèle</span>
                      )}
                    </h4>
                    <div className="flex items-center gap-4">
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{comment.date}</span>
                      {canManageComment(comment) && editingId !== comment.id && (
                        <div className="flex items-center gap-2">
                          {(firebaseUser && comment.userId === firebaseUser.uid) && (
                            <button onClick={() => startEditing(comment)} className="text-gray-400 hover:text-yellow-500 transition-colors">
                              <Edit size={14} />
                            </button>
                          )}
                          <button onClick={() => handleDeleteComment(comment.id)} className="text-gray-400 hover:text-red-500 transition-colors">
                            <Trash2 size={14} />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {editingId === comment.id ? (
                    <div className="mt-2 space-y-2">
                      <textarea
                        className="w-full p-4 bg-gray-50 rounded-xl border border-yellow-200 outline-none text-sm text-black focus:ring-1 focus:ring-yellow-400"
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        autoFocus
                      />
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleUpdateComment(comment.id)}
                          className="flex items-center gap-1 bg-yellow-400 text-white px-4 py-1.5 rounded-full text-xs font-bold hover:bg-yellow-500"
                        >
                          <Check size={14} /> Enregistrer
                        </button>
                        <button
                          onClick={cancelEditing}
                          className="flex items-center gap-1 bg-gray-100 text-gray-500 px-4 py-1.5 rounded-full text-xs font-bold hover:bg-gray-200"
                        >
                          <X size={14} /> Annuler
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-gray-600 text-sm leading-relaxed">{comment.text}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticleDetail;
