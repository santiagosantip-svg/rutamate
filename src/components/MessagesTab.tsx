import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Phone, Send, ArrowLeft } from 'lucide-react';
import { MOCK_CHATS } from '../data';
import { ChatSession, Message } from '../types';

interface MessagesTabProps {
  showToast: (msg: string, type: 'success' | 'info' | 'error') => void;
}

export default function MessagesTab({ showToast }: MessagesTabProps) {
  const [chats, setChats] = useState<ChatSession[]>(MOCK_CHATS);
  const [selectedChat, setSelectedChat] = useState<ChatSession | null>(null);
  const [inputText, setInputText] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [selectedChat, chats]);

  const handleSelectChat = (chat: ChatSession) => {
    setSelectedChat(chat);
    setChats(prev => prev.map(c => c.id === chat.id ? { ...c, unread: false } : c));
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !selectedChat) return;

    const userMsg: Message = {
      senderId: 'user',
      senderName: 'Carlos',
      text: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updatedChats = chats.map(c => {
      if (c.id === selectedChat.id) {
        const nextMessages = [...c.messages, userMsg];
        const nextChat = {
          ...c,
          lastMessage: inputText,
          timestamp: 'Ahora',
          messages: nextMessages
        };
        setSelectedChat(nextChat);
        return nextChat;
      }
      return c;
    });

    setChats(updatedChats);
    setInputText('');

    setTimeout(() => {
      const responses = [
        "¡Hola! Sí, todo va en orden. Nos vemos en el punto acordado.",
        "Hola Carlos, ya voy en camino. Te aviso cuando esté llegando.",
        "Perfecto tocayo, viajas con tranquilidad. RutaMate te acompaña.",
        "Disculpa, hay un poco de tráfico pero llego a tiempo. ¡Saludos!"
      ];
      const botMsg: Message = {
        senderId: 'driver',
        senderName: selectedChat.partnerName,
        text: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setChats(prev => prev.map(c => {
        if (c.id === selectedChat.id) {
          const nextMessages = [...c.messages, botMsg];
          const nextChat = {
            ...c,
            lastMessage: botMsg.text,
            timestamp: 'Ahora',
            messages: nextMessages
          };
          setSelectedChat(nextChat);
          return nextChat;
        }
        return c;
      }));
    }, 1500);
  };

  const chatList = (
    <>
      <div className="flex items-center justify-between py-2 border-b border-slate-100 shrink-0">
        <h1 className="text-xl lg:text-lg font-bold text-neutral-900 flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-primary" />
          Bandeja de mensajes
        </h1>
        <span className="text-xs bg-slate-100 px-3 py-1 rounded-full font-bold text-slate-700">
          {chats.filter(c => c.unread).length} pendientes
        </span>
      </div>

      <div className="space-y-2.5 flex-1 overflow-y-auto min-h-0 pt-2">
        {chats.map(chat => (
          <div
            key={chat.id}
            onClick={() => handleSelectChat(chat)}
            className={`flex gap-3 bg-white p-4 rounded-2xl border cursor-pointer transition-all hover:shadow-xs active:scale-[0.99] relative ${
              selectedChat?.id === chat.id
                ? 'border-primary border-l-4 border-l-primary shadow-sm'
                : chat.unread
                ? 'border-slate-100 border-l-4 border-l-primary'
                : 'border-slate-100'
            }`}
          >
            <img
              src={chat.partnerAvatar}
              alt={chat.partnerName}
              className="w-12 h-12 rounded-full object-cover border border-slate-200 shrink-0"
            />
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start">
                <h3 className="text-xs font-bold text-neutral-950 truncate">{chat.partnerName}</h3>
                <span className="text-[9px] text-neutral-600 font-bold shrink-0">{chat.timestamp}</span>
              </div>
              <p className={`text-xs mt-1 truncate ${chat.unread ? 'font-bold text-neutral-900' : 'text-neutral-600'}`}>
                {chat.lastMessage}
              </p>
            </div>
            {chat.unread && (
              <span className="absolute top-4 right-4 w-2 h-2 bg-error rounded-full" />
            )}
          </div>
        ))}
      </div>
    </>
  );

  const chatPanel = selectedChat ? (
    <>
      <div className="bg-white p-3 rounded-2xl border border-slate-100 flex items-center justify-between shrink-0 shadow-3xs">
        <button
          type="button"
          onClick={() => setSelectedChat(null)}
          className="flex items-center gap-1 text-xs text-primary font-bold hover:underline lg:hidden"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver</span>
        </button>
        <div className="flex items-center gap-2 flex-1 lg:flex-none lg:mx-auto">
          <img src={selectedChat.partnerAvatar} className="w-8 h-8 rounded-full object-cover" alt="Driver" />
          <h3 className="text-xs font-bold leading-tight">{selectedChat.partnerName}</h3>
        </div>
        <a href="tel:5555" className="p-1.5 bg-primary/10 hover:bg-primary/20 text-primary rounded-xl shrink-0 transition-all">
          <Phone className="w-3.5 h-3.5" />
        </a>
      </div>

      <div className="flex-1 p-3 overflow-y-auto space-y-3 bg-slate-50/30 rounded-2xl border border-slate-100 min-h-0">
        {selectedChat.messages.map((m, index) => {
          const isUser = m.senderId === 'user';
          return (
            <div
              key={index}
              className={`flex flex-col max-w-[75%] ${isUser ? 'ml-auto items-end animate-slice-left' : 'mr-auto items-start'}`}
            >
              <span className="text-[8px] text-neutral-600 mb-0.5 px-1 font-bold">{m.senderName}</span>
              <div className={`p-2.5 rounded-2xl text-xs shadow-3xs ${
                isUser
                  ? 'bg-primary text-white rounded-tr-none'
                  : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none'
              }`}>
                <p className="leading-snug">{m.text}</p>
              </div>
              <span className="text-[8px] text-neutral-600 mt-0.5 px-1 font-bold">{m.timestamp}</span>
            </div>
          );
        })}
        <div ref={chatEndRef} />
      </div>

      <form onSubmit={handleSendMessage} className="p-2 bg-white rounded-xl border border-slate-200 flex gap-2 shrink-0 shadow-3xs">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Escribe un mensaje de coordinación..."
          className="flex-grow text-xs px-3 py-2 outline-none border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary font-semibold"
        />
        <button type="submit" className="bg-primary text-white p-2 rounded-lg hover:bg-primary-700 transition-colors">
          <Send className="w-4 h-4" />
        </button>
      </form>
    </>
  ) : (
    <div className="hidden lg:flex flex-1 flex-col items-center justify-center text-center p-8 bg-white rounded-2xl border border-dashed border-slate-200">
      <MessageSquare className="w-12 h-12 text-primary mb-3 opacity-40" />
      <h3 className="text-sm font-bold text-neutral-900 mb-1">Selecciona una conversación</h3>
      <p className="text-xs text-neutral-600 max-w-[240px]">
        Elige un chat de la lista para coordinar tu próximo viaje.
      </p>
    </div>
  );

  return (
    <div className="animate-fade-in text-neutral-900 pb-2 w-full min-w-0 max-w-full overflow-x-hidden lg:grid lg:grid-cols-[minmax(280px,340px)_1fr] lg:gap-4 lg:min-h-[calc(100vh-8rem)]">
      <div className={`flex flex-col min-h-0 ${selectedChat ? 'hidden lg:flex' : 'flex'} lg:h-full`}>
        {chatList}
      </div>

      <div className={`flex flex-col gap-4 min-h-0 ${selectedChat ? 'flex' : 'hidden lg:flex'} lg:h-full h-[calc(100vh-10rem)] lg:min-h-[480px]`}>
        {chatPanel}
      </div>
    </div>
  );
}
