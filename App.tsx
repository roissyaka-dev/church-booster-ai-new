
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import MobileNav from './components/MobileNav';
import Landing from './pages/Landing';
import Home from './pages/Home';
import SocialBoost from './pages/SocialBoost';
import LogoPoster from './pages/LogoPoster';
import WebApp from './pages/WebApp';
import Shop from './pages/Shop';
import AdminDashboard from './pages/AdminDashboard';
import MemberProfile from './pages/MemberProfile';
import MonthlySubscription from './pages/MonthlySubscription';
import CommunityManagement from './pages/CommunityManagement';
import MediaProduction from './pages/MediaProduction';
import Blog from './pages/Blog';
import ArticleDetail from './pages/ArticleDetail';
import Portfolio from './pages/Portfolio';
import Solutions from './pages/Solutions';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import { UserRole, UserProfile, Product, ServiceOrder, AppNotification, BlogArticle } from './types';
import { PRODUCTS as INITIAL_PRODUCTS, ARTICLES as INITIAL_ARTICLES } from './constants';
import { useAuth } from './context/AuthContext';
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  where,
  doc,
  updateDoc,
  deleteDoc,
  orderBy,
  setDoc,
  serverTimestamp
} from 'firebase/firestore';
import { db } from './firebaseConfig';

const App: React.FC = () => {
  const { user: firebaseUser, profile, loading, logout: firebaseLogout } = useAuth();

  const [user, setUser] = useState<UserProfile>({
    name: 'Utilisateur',
    role: UserRole.USER,
    whatsapp: '',
    ministry: ''
  });

  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [orders, setOrders] = useState<ServiceOrder[]>([]);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [articles, setArticles] = useState<BlogArticle[]>(INITIAL_ARTICLES);

  // Sync state with profile from context
  useEffect(() => {
    if (profile) {
      setUser(profile);
    }
  }, [profile]);

  // Firestore Listeners
  useEffect(() => {
    // 1. Articles (Blog)
    const articlesQuery = query(collection(db, 'blog'));
    const unsubscribeArticles = onSnapshot(articlesQuery, (snapshot) => {
      const docs = snapshot.docs.map(d => ({ ...d.data(), id: d.id } as BlogArticle));
      if (docs.length > 0) {
        const sorted = [...docs].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        setArticles(sorted);
      }
    });

    // 2. Products
    const productsQuery = query(collection(db, 'products'));
    const unsubscribeProducts = onSnapshot(productsQuery, (snapshot) => {
      const docs = snapshot.docs.map(d => ({ ...d.data(), id: d.id } as Product));
      if (docs.length > 0) setProducts(docs);
    });

    let unsubscribeOrders = () => { };
    let unsubscribeNotifs = () => { };

    if (firebaseUser) {
      // 3. Orders 
      const ordersCol = collection(db, 'orders');
      const ordersQuery = user.role === UserRole.ADMIN
        ? query(ordersCol)
        : query(ordersCol, where('userId', '==', firebaseUser.uid));

      unsubscribeOrders = onSnapshot(ordersQuery, (snapshot) => {
        const docs = snapshot.docs.map(d => ({ ...d.data(), id: d.id } as ServiceOrder));
        const sorted = [...docs].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        setOrders(sorted);
      });

      // 4. Notifications
      const notifsQuery = query(
        collection(db, 'notifications'),
        where('role', 'in', [user.role, 'ALL'])
      );
      unsubscribeNotifs = onSnapshot(notifsQuery, (snapshot) => {
        const docs = snapshot.docs.map(d => ({ ...d.data(), id: d.id } as AppNotification));
        const sorted = [...docs].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        setNotifications(sorted);
      });
    }

    return () => {
      unsubscribeArticles();
      unsubscribeProducts();
      unsubscribeOrders();
      unsubscribeNotifs();
    };
  }, [firebaseUser, user.role]);

  const addNotification = async (title: string, message: string, role: UserRole, targetUserId?: string) => {
    await addDoc(collection(db, 'notifications'), {
      title,
      message,
      date: new Date().toLocaleString('fr-FR'),
      read: false,
      role,
      userId: targetUserId || null
    });
  };

  const markNotificationsAsRead = () => {
    notifications.forEach(async (n) => {
      if (!n.read) {
        await updateDoc(doc(db, 'notifications', n.id), { read: true });
      }
    });
  };

  const addOrder = async (type: string, details: any) => {
    if (!firebaseUser) return;
    await addDoc(collection(db, 'orders'), {
      userId: firebaseUser.uid,
      type,
      status: 'En attente',
      date: new Date().toLocaleDateString('fr-FR'),
      details
    });
    addNotification(
      "Nouvelle commande !",
      `Un pasteur a commandé : ${type}.`,
      UserRole.ADMIN
    );
  };

  const updateOrderStatus = async (id: string, status: ServiceOrder['status']) => {
    await updateDoc(doc(db, 'orders', id), { status });
    const order = orders.find(o => o.id === id);
    if (order) {
      addNotification(
        "Mise à jour de commande",
        `Le statut de votre commande #${id} (${order.type}) est passé à : ${status}.`,
        UserRole.USER,
        order.userId
      );
    }
  };

  const addProduct = async (product: Product) => {
    const { id, ...data } = product;
    await addDoc(collection(db, 'products'), data);
  };

  const addArticle = async (article: BlogArticle) => {
    const { id, ...data } = article;
    await addDoc(collection(db, 'blog'), data);
  };

  const updateArticle = async (updatedArticle: BlogArticle) => {
    const { id, ...data } = updatedArticle;
    await updateDoc(doc(db, 'blog', id), data);
  };

  const deleteArticle = async (id: string) => {
    await deleteDoc(doc(db, 'blog', id));
  };

  const updateProfile = async (profileUpdate: Partial<UserProfile>) => {
    if (!firebaseUser) return;
    try {
      await updateDoc(doc(db, 'users', firebaseUser.uid), profileUpdate);
    } catch (error) {
      console.error("Error updating profile:", error);
    }
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={!loading && firebaseUser ? <Navigate to="/home" /> : <Login />} />
          <Route path="/signup" element={!loading && firebaseUser ? <Navigate to="/home" /> : <SignUp />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/solutions" element={<Solutions />} />

          <Route path="/*" element={
            loading ? (
              <div className="min-h-screen flex items-center justify-center bg-white">
                <div className="w-12 h-12 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : firebaseUser ? (
              <>
                <Navbar
                  user={user}
                  onLogout={firebaseLogout}
                  notifications={notifications.filter(n => n.role === user.role)}
                  onMarkRead={markNotificationsAsRead}
                />
                <main className="flex-1 bg-white pb-20 sm:pb-0">
                  <Routes>
                    <Route path="home" element={<Home />} />
                    <Route path="boost" element={<SocialBoost addOrder={addOrder} />} />
                    <Route path="design" element={<LogoPoster addOrder={addOrder} />} />
                    <Route path="web-app" element={<WebApp addOrder={addOrder} />} />
                    <Route path="shop" element={<Shop products={products} />} />
                    <Route path="subscription" element={<MonthlySubscription addOrder={addOrder} />} />
                    <Route path="community" element={<CommunityManagement addOrder={addOrder} />} />
                    <Route path="media" element={<MediaProduction addOrder={addOrder} />} />
                    <Route path="profile" element={<MemberProfile user={user} orders={orders} onUpdateProfile={updateProfile} />} />
                    <Route path="blog" element={<Blog articles={articles} />} />
                    <Route path="blog/:id" element={<ArticleDetail articles={articles} user={user} />} />

                    <Route
                      path="admin"
                      element={
                        user.role === UserRole.ADMIN
                          ? <AdminDashboard
                            orders={orders}
                            updateOrderStatus={updateOrderStatus}
                            addProduct={addProduct}
                            articles={articles}
                            addArticle={addArticle}
                            updateArticle={updateArticle}
                            deleteArticle={deleteArticle}
                          />
                          : <Navigate to="/home" />
                      }
                    />

                    <Route path="*" element={<Navigate to="/home" />} />
                  </Routes>
                </main>
                <MobileNav userRole={user.role} />
              </>
            ) : (
              <Navigate to="/login" />
            )
          } />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
