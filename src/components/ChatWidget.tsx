import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MessageSquare,
  X,
  Send,
  Sparkles,
  Bot,
  User,
  Phone,
  Maximize2,
  Minimize2,
  Trash2,
  ArrowUpRight,
  ExternalLink,
  ChevronDown,
  Globe,
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
  CornerDownLeft
} from 'lucide-react';
import { Language, PageId } from '../types';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  suggestedContacts?: {
    name: string;
    role: string;
    phone: string;
    whatsapp: string;
    rate: string;
  }[];
}

interface ChatWidgetProps {
  language: Language;
  onNavigate?: (page: PageId) => void;
}

export const ChatWidget: React.FC<ChatWidgetProps> = ({ language, onNavigate }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [inputMessage, setInputMessage] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [hasUnread, setHasUnread] = useState<boolean>(true);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-1',
      role: 'assistant',
      content:
        language === 'ar'
          ? 'مرحباً بك في IKI STARTUP! 👋 أنا مستشارك الذكي. كيف يمكنني مساعدتك في تطوير أو إطلاق مشروعك اليوم؟'
          : language === 'fr'
          ? 'Bienvenue chez IKI STARTUP ! 👋 Je suis votre conseiller intelligent. Comment puis-je vous aider dans votre projet aujourd hui ?'
          : 'Welcome to IKI STARTUP! 👋 I am your AI startup advisor. How can I help you launch or scale your business today?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const quickActionChips = [
    {
      id: 'name-check',
      label: language === 'ar' ? '🔍 كيف أتحقق من توفر اسم مشروعي؟' : '🔍 Vérifier le nom de projet',
      query: language === 'ar' ? 'كيف أتحقق من توفر اسم مشروعي والعلامة التجارية والنطاقات؟' : 'Comment vérifier la disponibilité du nom de ma startup ?',
    },
    {
      id: 'web-dev',
      label: language === 'ar' ? '💻 أريد تطوير موقع إلكتروني' : '💻 Développement de site web',
      query: language === 'ar' ? 'أريد تطوير موقع إلكتروني أو تطبيق لمشروعي، ما هي الخدمات والخطوات المتاحة؟' : 'Je souhaite développer un site web ou une application pour mon projet.',
    },
    {
      id: 'marketing',
      label: language === 'ar' ? '📈 استشارة تسويقية وحملات' : '📈 Stratégie Marketing & Ads',
      query: language === 'ar' ? 'أحتاج استشارة تسويقية وحملات إعلانية لجلب أول الزبائن والمبيعات.' : 'J ai besoin d un conseil marketing et d acquisition client.',
    },
    {
      id: 'contact-team',
      label: language === 'ar' ? '📞 التواصل المباشر مع المسؤولين' : '📞 Parler à un responsable',
      query: language === 'ar' ? 'أريد التواصل المباشر مع مسؤولي ومستشاري المنصة.' : 'Je souhaite contacter directement les responsables.',
    },
  ];

  const teamContacts = [
    {
      name: 'أستاذ سمير',
      role: 'المدير التنفيذي (الرؤية وتطوير الأعمال)',
      phone: '0661862506',
      whatsapp: 'https://wa.me/212661862506?text=' + encodeURIComponent('مرحباً أستاذ سمير، أود استشارة استراتيجية بخصوص مشروع على منصة IKIPAS.'),
      rate: '56%',
    },
    {
      name: 'المهدي',
      role: 'مسؤول تطوير المواقع والحلول التقنية',
      phone: '0700635666',
      whatsapp: 'https://wa.me/212700635666?text=' + encodeURIComponent('مرحباً المهدي، أود الاستفسار حول تطوير موقع أو منصة لمشروعي.'),
      rate: '96% ⚡',
    },
    {
      name: 'سعد',
      role: 'خبير التسويق وجلب العملاء',
      phone: '0780461374',
      whatsapp: 'https://wa.me/212780461374?text=' + encodeURIComponent('مرحباً سعد، أود استشارة حول التسويق وحملات اكتساب العملاء.'),
      rate: '96% ⚡',
    },
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setHasUnread(false);
      setTimeout(() => {
        inputRef.current?.focus();
      }, 200);
    }
  }, [isOpen, messages]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputMessage).trim();
    if (!text || isLoading) return;

    const userMsg: Message = {
      id: 'user-' + Date.now(),
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInputMessage('');
    setIsLoading(true);

    try {
      // Check if text triggers contact suggestion directly
      const lowerText = text.toLowerCase();
      const needsContacts =
        lowerText.includes('تواصل') ||
        lowerText.includes('مسؤول') ||
        lowerText.includes('سمير') ||
        lowerText.includes('المهدي') ||
        lowerText.includes('سعد') ||
        lowerText.includes('هاتف') ||
        lowerText.includes('واتساب') ||
        lowerText.includes('رقم') ||
        lowerText.includes('عرض سعر') ||
        lowerText.includes('devis') ||
        lowerText.includes('contact');

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      const data = await response.json();
      const botReply = data.reply || 'شكراً لتواصلك! كيف يمكنني إفادتك أكثر؟';

      const assistantMsg: Message = {
        id: 'bot-' + Date.now(),
        role: 'assistant',
        content: botReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedContacts: needsContacts ? teamContacts : undefined,
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (error) {
      console.error('Chat error:', error);
      const fallbackReply =
        language === 'ar'
          ? 'يسعدنا دائماً خدمتك! يمكنك تصفح خدمات المنصة أو التواصل المباشر مع مسؤولينا عبر الأرقام التالية:'
          : 'Nous sommes ravis de vous accompagner ! Vous pouvez contacter directement notre équipe :';

      setMessages((prev) => [
        ...prev,
        {
          id: 'bot-err-' + Date.now(),
          role: 'assistant',
          content: fallbackReply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          suggestedContacts: teamContacts,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: 'welcome-reset',
        role: 'assistant',
        content:
          language === 'ar'
            ? 'تم بدء محادثة جديدة. كيف يمكنني مساعدتك في مشروعك اليوم؟'
            : 'Nouvelle conversation démarrée. Comment puis-je vous aider ?',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  const renderFormattedText = (text: string) => {
    // Format bold markdown (**text** or *text*) and linebreaks
    const lines = text.split('\n');
    return lines.map((line, lIdx) => {
      // Check if bullet point
      const isBullet = line.trim().startsWith('- ') || line.trim().startsWith('* ') || line.trim().startsWith('• ');
      const cleanLine = isBullet ? line.trim().replace(/^[-*•]\s*/, '') : line;

      const parts = cleanLine.split(/(\*\*.*?\*\*)/g);

      return (
        <div key={lIdx} className={`${isBullet ? 'flex items-start gap-1.5 my-1 ps-2' : 'my-0.5'}`}>
          {isBullet && <span className="text-orange-400 font-bold">•</span>}
          <span>
            {parts.map((part, pIdx) => {
              if (part.startsWith('**') && part.endsWith('**')) {
                return (
                  <strong key={pIdx} className="font-bold text-white text-orange-300">
                    {part.slice(2, -2)}
                  </strong>
                );
              }
              return part;
            })}
          </span>
        </div>
      );
    });
  };

  return (
    <>
      {/* FLOATING ACTION BUTTON */}
      <div className="fixed bottom-6 right-6 z-50 select-none">
        <AnimatePresence>
          {!isOpen && (
            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsOpen(true)}
              className="relative group p-4 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white shadow-2xl shadow-indigo-500/50 hover:shadow-indigo-500/70 border-2 border-white/20 transition-all duration-300 flex items-center justify-center cursor-pointer"
              aria-label="Open AI Assistant"
            >
              {/* Pulsing visual halo */}
              <span className="absolute -inset-1 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-emerald-500 opacity-40 blur-md group-hover:opacity-75 animate-pulse transition duration-500"></span>

              <div className="relative flex items-center gap-2.5">
                <div className="relative">
                  <Bot className="w-7 h-7 text-white animate-bounce-subtle" />
                  <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 border-2 border-indigo-900 animate-ping"></span>
                  <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 border-2 border-indigo-900"></span>
                </div>
                <div className="hidden sm:flex flex-col items-start pr-1 text-right">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-300 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-amber-300" />
                    <span>IKI Assistant</span>
                  </span>
                  <span className="text-xs font-bold text-white font-['Cairo']">
                    مستشارك الذكي ⚡
                  </span>
                </div>
              </div>

              {/* Unread badge */}
              {hasUnread && (
                <span className="absolute -top-1 -left-1 px-2 py-0.5 rounded-full bg-orange-500 text-white text-[10px] font-black border border-slate-900 shadow-md">
                  1
                </span>
              )}
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* CHATBOT FLOATING WINDOW */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.92 }}
            transition={{ type: 'spring', damping: 26, stiffness: 280 }}
            className={`fixed z-50 right-3 sm:right-6 bottom-4 sm:bottom-6 flex flex-col bg-slate-950/95 backdrop-blur-2xl border border-slate-800/90 rounded-3xl shadow-2xl shadow-indigo-950/70 overflow-hidden transition-all duration-300 ${
              isExpanded
                ? 'w-[calc(100vw-24px)] sm:w-[650px] h-[88vh] max-h-[820px]'
                : 'w-[calc(100vw-24px)] sm:w-[410px] h-[600px] max-h-[85vh]'
            }`}
          >
            {/* CHAT HEADER */}
            <div className="p-4 bg-gradient-to-r from-slate-900 via-indigo-950/80 to-slate-900 border-b border-slate-800/80 flex items-center justify-between relative">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30 border border-white/20">
                    <Bot className="w-6 h-6" />
                  </div>
                  <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-slate-950"></span>
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-extrabold text-white text-base font-['Cairo']">
                      IKI Assistant
                    </h3>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[10px] font-bold">
                      Tier 1 AI
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span>خدمة العملاء والمواكبة الذكية الفورية</span>
                  </p>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-1 text-slate-400">
                <button
                  onClick={handleClearChat}
                  title="مسح المحادثة"
                  className="p-1.5 rounded-xl hover:bg-slate-800/80 hover:text-white transition cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  title={isExpanded ? 'تصغير' : 'تكبير'}
                  className="hidden sm:block p-1.5 rounded-xl hover:bg-slate-800/80 hover:text-white transition cursor-pointer"
                >
                  {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  title="إغلاق"
                  className="p-1.5 rounded-xl hover:bg-rose-500/20 hover:text-rose-300 transition cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* MESSAGES SCROLL AREA */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 text-sm scrollbar-thin scrollbar-thumb-slate-800">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'} space-y-1`}
                >
                  <div className="flex items-end gap-2 max-w-[88%]">
                    {msg.role === 'assistant' && (
                      <div className="w-7 h-7 rounded-xl bg-indigo-600/30 border border-indigo-500/30 flex items-center justify-center text-indigo-300 shrink-0 mb-1">
                        <Sparkles className="w-3.5 h-3.5" />
                      </div>
                    )}

                    <div
                      className={`p-3.5 rounded-2xl leading-relaxed ${
                        msg.role === 'user'
                          ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-br-none shadow-md shadow-indigo-600/20'
                          : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-bl-none shadow-sm'
                      }`}
                    >
                      <div className="text-xs sm:text-[13px]">{renderFormattedText(msg.content)}</div>

                      {/* Escalation Contact Cards inside message */}
                      {msg.suggestedContacts && (
                        <div className="mt-3 pt-3 border-t border-slate-800/80 space-y-2">
                          <span className="text-[11px] font-bold text-orange-400 block">
                            👤 مسؤولو المنصة للتواصل المباشر:
                          </span>
                          <div className="space-y-2">
                            {msg.suggestedContacts.map((c, i) => (
                              <div
                                key={i}
                                className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-2"
                              >
                                <div className="text-right">
                                  <div className="flex items-center gap-1.5">
                                    <span className="font-bold text-white text-xs">{c.name}</span>
                                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-mono">
                                      {c.rate}
                                    </span>
                                  </div>
                                  <span className="text-[10px] text-slate-400 block">{c.role}</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                  <a
                                    href={c.whatsapp}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold flex items-center gap-1 transition"
                                  >
                                    <MessageSquare className="w-3 h-3" />
                                    <span>واتساب</span>
                                  </a>
                                  <a
                                    href={`tel:${c.phone}`}
                                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] font-bold transition"
                                  >
                                    <Phone className="w-3 h-3 text-orange-400" />
                                  </a>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <span className="text-[10px] text-slate-500 px-1">{msg.timestamp}</span>
                </div>
              ))}

              {/* Typing indicator */}
              {isLoading && (
                <div className="flex items-center gap-2 text-slate-400 text-xs">
                  <div className="w-7 h-7 rounded-xl bg-indigo-600/30 border border-indigo-500/30 flex items-center justify-center text-indigo-300 shrink-0">
                    <Sparkles className="w-3.5 h-3.5 animate-spin" />
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce"></span>
                    <span className="w-2 h-2 rounded-full bg-purple-400 animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-bounce [animation-delay:0.4s]"></span>
                    <span className="text-[11px] text-slate-400 font-medium mr-1.5">
                      IKI Assistant يكتب الآن...
                    </span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* QUICK ACTION CHIPS */}
            <div className="px-3 py-2 bg-slate-950/80 border-t border-slate-900 flex items-center gap-2 overflow-x-auto scrollbar-none">
              {quickActionChips.map((chip) => (
                <button
                  key={chip.id}
                  onClick={() => handleSendMessage(chip.query)}
                  disabled={isLoading}
                  className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-indigo-950/70 border border-slate-800 hover:border-indigo-500/50 text-slate-300 hover:text-white text-xs whitespace-nowrap transition-all duration-200 cursor-pointer shrink-0 active:scale-95 disabled:opacity-50"
                >
                  {chip.label}
                </button>
              ))}
            </div>

            {/* INPUT FOOTER */}
            <div className="p-3 bg-slate-900/95 border-t border-slate-800/80">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="flex items-center gap-2"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder={
                    language === 'ar'
                      ? 'اكتب استفسارك هنا (مثلاً: كيف أبدأ مشروعي؟)...'
                      : 'Tapez votre message ici...'
                  }
                  disabled={isLoading}
                  className="flex-1 bg-slate-950 border border-slate-800 focus:border-indigo-500 rounded-2xl px-4 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none transition disabled:opacity-50"
                />

                <button
                  type="submit"
                  disabled={!inputMessage.trim() || isLoading}
                  className="p-2.5 sm:px-4 sm:py-2.5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold transition-all shadow-md shadow-indigo-600/30 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Send className="w-4 h-4" />
                  <span className="hidden sm:inline text-xs font-bold font-['Cairo']">إرسال</span>
                </button>
              </form>

              <div className="flex items-center justify-between text-[10px] text-slate-500 mt-2 px-1">
                <span>⚡ مدعوم بنموذج Gemini 3.7 الذكي</span>
                <span>المستوى الأول • IKI STARTUP</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
