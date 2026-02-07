
import { Link, useLocation } from 'react-router-dom';
import { UserRole, UserProfile, AppNotification } from '../types';
import { Home, ShoppingBag, User, LogOut, ShieldCheck, RefreshCw, Bell, Newspaper } from 'lucide-react';
import React, { useState } from 'react';

interface NavbarProps {
  user: UserProfile;
  onLogout: () => void;
  notifications: AppNotification[];
  onMarkRead: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogout, notifications, onMarkRead }) => {
  const location = useLocation();
  const [showNotifs, setShowNotifs] = useState(false);
  const isActive = (path: string) => location.pathname === path;

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/home" className="flex-shrink-0 flex items-center gap-2">
              <div className="w-8 h-8 bg-yellow-400 rounded-lg flex items-center justify-center font-bold text-white">CB</div>
              <span className="font-bold text-xl text-gray-900 hidden sm:block">Church Booster <span className="text-yellow-500">AI</span></span>
            </Link>

            <div className="hidden sm:ml-8 sm:flex sm:space-x-4">
              <Link to="/home" className={`px-4 py-2 rounded-full text-sm font-bold transition-colors ${isActive('/home') ? 'bg-yellow-400 text-white' : 'text-gray-500 hover:bg-gray-100'}`}>Accueil</Link>
              <Link to="/blog" className={`px-4 py-2 rounded-full text-sm font-bold transition-colors ${isActive('/blog') ? 'bg-yellow-400 text-white' : 'text-gray-500 hover:bg-gray-100'}`}>Blog</Link>
              <Link to="/shop" className={`px-4 py-2 rounded-full text-sm font-bold transition-colors ${isActive('/shop') ? 'bg-yellow-400 text-white' : 'text-gray-500 hover:bg-gray-100'}`}>Boutique</Link>
              <Link to="/profile" className={`px-4 py-2 rounded-full text-sm font-bold transition-colors ${isActive('/profile') ? 'bg-yellow-400 text-white' : 'text-gray-500 hover:bg-gray-100'}`}>Mon Profil</Link>
              {user.role === UserRole.ADMIN && (
                <Link to="/admin" className={`px-4 py-2 rounded-full text-sm font-bold transition-colors flex items-center gap-2 ${isActive('/admin') ? 'bg-black text-white' : 'text-black border border-gray-200 hover:bg-gray-50'}`}>
                  <ShieldCheck size={16} /> Administration
                </Link>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Notifications Dropdown */}
            <div className="relative">
              <button
                onClick={() => { setShowNotifs(!showNotifs); onMarkRead(); }}
                className="p-2 text-gray-400 hover:text-yellow-500 relative transition-colors bg-gray-50 rounded-full"
              >
                <Bell size={20} />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </button>

              {showNotifs && (
                <div className="absolute right-0 mt-3 w-80 bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden z-[60] animate-in slide-in-from-top-2 duration-300">
                  <div className="p-4 bg-yellow-50 border-b border-gray-100 flex justify-between items-center">
                    <h4 className="font-black text-xs uppercase tracking-widest text-yellow-700">Notifications</h4>
                    <span className="text-[10px] bg-white px-2 py-1 rounded-full text-gray-400 font-bold">{notifications.length}</span>
                  </div>
                  <div className="max-h-96 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="p-8 text-center text-gray-400 text-sm italic">Aucune notification pour le moment.</div>
                    ) : (
                      notifications.map(n => (
                        <div key={n.id} className={`p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors ${!n.read ? 'bg-yellow-50/30' : ''}`}>
                          <p className="font-bold text-gray-800 text-sm">{n.title}</p>
                          <p className="text-xs text-gray-500 mt-1 leading-relaxed">{n.message}</p>
                          <p className="text-[10px] text-gray-400 mt-2 font-medium">{n.date}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            <Link to="/profile" className="flex items-center gap-2 px-4 py-2 bg-gray-50 rounded-full border border-gray-100 hover:border-yellow-200 transition-all">
              <div className="w-6 h-6 rounded-full bg-yellow-400 flex items-center justify-center text-white">
                <User size={14} />
              </div>
              <span className="text-sm font-bold text-gray-700 hidden xs:block">{user.name}</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
