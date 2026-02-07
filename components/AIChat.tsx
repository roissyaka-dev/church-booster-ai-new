
import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, MessageCircle, ArrowRight } from 'lucide-react';
import { getAIAdvice } from '../services/geminiService';
import { Link } from 'react-router-dom';

interface Message {
  role: 'user' | 'ai';
  text: string;
}

const AIChat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    const aiResponse = await getAIAdvice(userMsg);
    setMessages(prev => [...prev, { role: 'ai', text: aiResponse }]);
    setLoading(false);
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg border border-gray-100 flex flex-col h-[500px] overflow-hidden">
      <div className="p-4 border-b bg-yellow-50 flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-yellow-400 flex items-center justify-center text-white">
          <Bot size={18} />
        </div>
        <div>
          <h3 className="font-bold text-gray-800 leading-tight">Assistant Communication</h3>
          <p className="text-xs text-yellow-700">Propulsé par Gemini AI</p>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50">
        {messages.length === 0 && (
          <div className="text-center py-10 px-6">
            <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageCircle className="text-yellow-600" size={32} />
            </div>
            <p className="text-gray-500">Posez vos questions sur la communication digitale chrétienne.</p>
          </div>
        )}
        
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
              m.role === 'user' 
                ? 'bg-yellow-400 text-white rounded-tr-none' 
                : 'bg-white border border-gray-200 text-gray-800 shadow-sm rounded-tl-none'
            }`}>
              {m.text}
              {m.role === 'ai' && (
                <Link to="/shop" className="mt-3 flex items-center gap-1 text-xs font-bold text-yellow-600 border-t pt-2 border-gray-100 hover:underline">
                  Voir nos formations pour aller plus loin <ArrowRight size={12} />
                </Link>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white border border-gray-200 p-3 rounded-2xl animate-pulse flex gap-2">
              <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce [animation-delay:-.3s]"></div>
              <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce [animation-delay:-.5s]"></div>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t bg-white">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Posez votre question..."
            className="flex-1 bg-gray-100 border-none rounded-full px-4 py-2 focus:ring-2 focus:ring-yellow-400 text-sm text-black outline-none"
          />
          <button
            onClick={handleSend}
            className="w-10 h-10 bg-yellow-400 text-white rounded-full flex items-center justify-center hover:bg-yellow-500 transition-colors"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIChat;
