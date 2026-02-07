
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, ShoppingBag, User, MessageCircle, ShieldCheck, Newspaper } from 'lucide-react';
import { UserRole } from '../types';

interface MobileNavProps {
  userRole: UserRole;
}

const MobileNav: React.FC<MobileNavProps> = ({ userRole }) => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="sm:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-100 px-4 py-3 z-50 flex justify-between items-center shadow-[0_-4px_20px_rgba(0,0,0,0.05)] rounded-t-[2rem]">
      <Link 
        to="/home" 
        className={`flex flex-col items-center gap-1 transition-all ${isActive('/home') ? 'text-yellow-500 scale-110' : 'text-gray-400'}`}
      >
        <Home size={22} strokeWidth={isActive('/home') ? 2.5 : 2} />
        <span className="text-[9px] font-black">Accueil</span>
      </Link>

      <Link 
        to="/blog" 
        className={`flex flex-col items-center gap-1 transition-all ${isActive('/blog') ? 'text-yellow-500 scale-110' : 'text-gray-400'}`}
      >
        <Newspaper size={22} strokeWidth={isActive('/blog') ? 2.5 : 2} />
        <span className="text-[9px] font-black">Blog</span>
      </Link>

      <Link 
        to="/home" 
        onClick={() => {
          setTimeout(() => {
            document.getElementById('ai-chat-section')?.scrollIntoView({ behavior: 'smooth' });
          }, 100);
        }}
        className={`flex flex-col items-center gap-1 transition-all text-gray-400`}
      >
        <div className="bg-yellow-400 text-white p-3 rounded-full -mt-10 shadow-lg shadow-yellow-200 border-4 border-white animate-bounce-slow">
          <MessageCircle size={24} />
        </div>
        <span className="text-[9px] font-black mt-1">Assistant</span>
      </Link>

      <Link 
        to="/shop" 
        className={`flex flex-col items-center gap-1 transition-all ${isActive('/shop') ? 'text-yellow-500 scale-110' : 'text-gray-400'}`}
      >
        <ShoppingBag size={22} strokeWidth={isActive('/shop') ? 2.5 : 2} />
        <span className="text-[9px] font-black">Boutique</span>
      </Link>

      {userRole === UserRole.ADMIN ? (
        <Link 
          to="/admin" 
          className={`flex flex-col items-center gap-1 transition-all ${isActive('/admin') ? 'text-yellow-500 scale-110' : 'text-gray-400'}`}
        >
          <ShieldCheck size={22} strokeWidth={isActive('/admin') ? 2.5 : 2} />
          <span className="text-[9px] font-black">Admin</span>
        </Link>
      ) : (
        <Link 
          to="/profile" 
          className={`flex flex-col items-center gap-1 transition-all ${isActive('/profile') ? 'text-yellow-500 scale-110' : 'text-gray-400'}`}
        >
          <User size={22} strokeWidth={isActive('/profile') ? 2.5 : 2} />
          <span className="text-[9px] font-black">Profil</span>
        </Link>
      )}
    </div>
  );
};

export default MobileNav;
