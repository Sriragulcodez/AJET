import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, LogOut, ChevronDown, Sparkles, Bot, HelpCircle } from 'lucide-react';
import { askQuestion } from '../api/client';

const WorkspacePage = () => {
    const navigate = useNavigate();
    const messagesEndRef = useRef(null);
    
    const [session, setSession] = useState(null);
    const [query, setQuery] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [activeFaq, setActiveFaq] = useState(null);
    const [messages, setMessages] = useState([
        { role: 'ai', text: 'Greetings operator. AJET-BOT intelligence core online. Query your document below.', citations: [] }
    ]);

    useEffect(() => {
        const sessionData = localStorage.getItem('ajet_session');
        if (!sessionData) {
            navigate('/');
        } else {
            setSession(JSON.parse(sessionData));
        }
    }, [navigate]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isTyping]);

    // Enhanced cleaner to strip ALL types of AI citation artifacts (e.g., [Pages 6, 10, 16, 18], [Page 6], [6, 10], etc.)
    const cleanAiText = (text) => {
        if (!text) return '';
        return text
            .replace(/\[\s*(?:pages?|p\.?)\s*[\d,\s–-]+\]/gi, '') // Catches [Pages 6, 10, 16, 18], [Page 6]
            .replace(/\[\s*\d+(\s*,\s*\d+)*\s*\]/gi, '')               // Catches bracketed numbers like [6, 10]
            .replace(/\s{2,}/g, ' ')                                   // Normalizes spacing
            .trim();
    };

    const handleAsk = async (e) => {
        e.preventDefault();
        if (!query.trim() || !session) return;

        const userText = query.trim();
        setQuery('');
        setMessages(prev => [...prev, { role: 'user', text: userText, citations: [] }]);
        setIsTyping(true);

        try {
            const data = await askQuestion(session.doc_id, userText);
            setMessages(prev => [...prev, { 
                role: 'ai', 
                text: cleanAiText(data.answer), 
                citations: data.cited_pages || [] 
            }]);
        } catch (error) {
            setMessages(prev => [...prev, { 
                role: 'ai', 
                text: 'System Error: Failed to establish neural link with Groq API.', 
                citations: [] 
            }]);
        } finally {
            setIsTyping(false);
        }
    };

    const toggleFaq = (index) => {
        setActiveFaq(activeFaq === index ? null : index);
    };

    if (!session) return null;

    return (
        <div className="min-h-screen bg-black text-white font-sans selection:bg-[#ff3399] selection:text-white flex flex-col relative overflow-x-hidden">
            
            {/* Retro Sci-Fi Neon Framing Lines */}
            <div className="absolute top-6 left-6 right-6 h-[2px] bg-gradient-to-r from-[#00ccff] via-[#b366ff] to-[#ff3399] pointer-events-none z-30 opacity-70 hidden lg:block">
                <div className="absolute left-0 top-0 w-2 h-2 bg-[#00ccff]" />
                <div className="absolute right-0 top-0 w-2 h-2 bg-[#ff3399]" />
            </div>

            {/* Top Navigation Bar */}
            <nav className="p-8 flex justify-between items-center z-40 relative">
                <div className="flex items-center gap-3">
                    <span className="text-xs font-mono tracking-widest text-[#00ccff] uppercase border border-[#00ccff]/30 px-3 py-1 bg-[#00ccff]/10">
                        EXPERIENCE
                    </span>
                </div>
                <button 
                    onClick={() => { localStorage.removeItem('ajet_session'); navigate('/'); }}
                    className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest bg-[#ff3399]/10 text-[#ff3399] border border-[#ff3399]/30 px-6 py-2.5 rounded-none hover:bg-[#ff3399] hover:text-white transition"
                >
                    <LogOut className="w-4 h-4" /> Terminate Session
                </button>
            </nav>

            {/* Main Header with AJET-BOT Name */}
            <header className="text-center relative z-20 px-4 mt-2">
                <motion.h1 
                    initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
                    className="font-display text-[clamp(3.5rem,10vw,9rem)] font-black tracking-tighter uppercase leading-none bg-gradient-to-r from-[#00ccff] via-[#b366ff] to-[#ff3399] bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(0,204,255,0.3)]"
                >
                    AJET-BOT
                </motion.h1>
                <p className="text-gray-400 font-mono text-xs md:text-sm tracking-[0.2em] uppercase mt-2">
                    ACTIVE DOCUMENT REPOSITORY // SECURE NODE: <span className="text-white">{session.name}</span>
                </p>
            </header>

            {/* Core Workspace Layout */}
            <main className="max-w-[1600px] w-full mx-auto p-6 lg:p-12 flex-grow grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-20">
                
                {/* Active Chat Interface */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
                    className="lg:col-span-8 bg-[#0c0c0c] border border-white/10 flex flex-col h-[650px] relative shadow-2xl"
                >
                    <div className="bg-black border-b border-white/10 px-6 py-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Bot className="w-5 h-5 text-[#00ccff] animate-pulse" />
                            <span className="font-mono text-xs text-gray-400 tracking-wider">AJET_NEURAL_LINK // {session.pages} PAGES INDEXED</span>
                        </div>
                        <span className="text-xs font-mono text-[#ff3399] flex items-center gap-1.5">
                            <Sparkles className="w-3.5 h-3.5" /> GROQ LPU READY
                        </span>
                    </div>

                    <div className="flex-grow p-6 lg:p-8 overflow-y-auto space-y-6 custom-scrollbar">
                        {messages.map((msg, idx) => (
                            <motion.div 
                                key={idx}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div className={`max-w-[85%] p-5 text-[0.95rem] leading-relaxed border ${
                                    msg.role === 'user' 
                                    ? 'bg-[#ff3399] text-white border-[#ff3399]' 
                                    : 'bg-[#141414] border-white/10 text-gray-200'
                                }`}>
                                    <p dangerouslySetInnerHTML={{ __html: msg.text.replace(/\n/g, '<br>') }} />
                                    
                                    {msg.citations?.length > 0 && (
                                        <div className="mt-4 pt-3 border-t border-white/10 border-dashed">
                                            <span className="inline-block bg-[#00ccff]/10 text-[#00ccff] border border-[#00ccff]/30 font-mono text-xs px-2.5 py-1">
                                                CITED SOURCES: PAGE(S) {[...new Set(msg.citations)].sort((a,b)=>a-b).join(', ')}
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        ))}

                        {isTyping && (
                            <div className="flex justify-start">
                                <div className="bg-[#141414] border border-white/10 p-5 flex items-center gap-2">
                                    <div className="w-2 h-2 bg-[#00ccff] rounded-full animate-bounce" />
                                    <div className="w-2 h-2 bg-[#b366ff] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                                    <div className="w-2 h-2 bg-[#ff3399] rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                                    <span className="text-gray-400 font-mono text-xs ml-2">AJET-BOT is calculating response...</span>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    <div className="p-4 bg-black border-t border-white/10">
                        <form onSubmit={handleAsk} className="flex gap-4">
                            <input 
                                type="text" 
                                value={query} 
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Ask AJET-BOT a question about your document..." 
                                className="flex-grow bg-white/5 border border-white/15 text-white px-6 py-4 focus:outline-none focus:border-[#00ccff] transition font-sans text-sm"
                                disabled={isTyping}
                            />
                            <button 
                                type="submit" 
                                disabled={isTyping || !query.trim()} 
                                className="bg-[#ff3399] text-white px-8 font-bold uppercase tracking-wider hover:bg-[#ff1a8c] transition disabled:opacity-50 flex items-center justify-center shadow-[0_0_15px_rgba(255,51,153,0.4)]"
                            >
                                <Send className="w-5 h-5" />
                            </button>
                        </form>
                    </div>
                </motion.div>

                {/* FAQ & Diagnostics Panel */}
                <motion.div 
                    initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
                    className="lg:col-span-4 bg-black border border-white/10 p-6 relative shadow-2xl"
                >
                    <div className="border-b border-white/10 pb-4 mb-6 flex justify-between items-center">
                        <h3 className="font-display text-xl uppercase tracking-widest text-gray-300 flex items-center gap-2">
                            <HelpCircle className="w-5 h-5 text-[#00ccff]" /> FAQs
                        </h3>
                        <span className="text-xs font-mono text-gray-500">[SYSTEM GUIDE]</span>
                    </div>

                    <div className="space-y-4 font-sans">
                        <div className="border border-white/10 bg-[#0c0c0c] transition">
                            <button 
                                onClick={() => toggleFaq(1)}
                                className="w-full p-4 text-left flex justify-between items-center font-bold text-sm tracking-wide text-gray-200 hover:text-[#00ccff]"
                            >
                                <span>WHAT IS AJET-BOT?</span>
                                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${activeFaq === 1 ? 'rotate-180 text-[#ff3399]' : ''}`} />
                            </button>
                            <AnimatePresence>
                                {activeFaq === 1 && (
                                    <motion.div 
                                        initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden px-4 pb-4 text-xs text-gray-400 leading-relaxed border-t border-white/5 pt-3 font-mono"
                                    >
                                        AJET-BOT is an advanced vectorless document AI built on a structural PageIndex architecture, powered by Groq LPU inference for instantaneous, exact page citations.
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        <div className="border border-white/10 bg-[#0c0c0c] transition">
                            <button 
                                onClick={() => toggleFaq(2)}
                                className="w-full p-4 text-left flex justify-between items-center font-bold text-sm tracking-wide text-gray-200 hover:text-[#00ccff]"
                            >
                                <span>HOW TO USE AJET-BOT?</span>
                                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${activeFaq === 2 ? 'rotate-180 text-[#ff3399]' : ''}`} />
                            </button>
                            <AnimatePresence>
                                {activeFaq === 2 && (
                                    <motion.div 
                                        initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden px-4 pb-4 text-xs text-gray-400 leading-relaxed border-t border-white/5 pt-3 font-mono"
                                    >
                                        Upload any PDF document on the home terminal. Once indexed, type any query into the prompt box to extract precise text segments mapped directly to document pages.
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        <div className="border border-white/10 bg-[#0c0c0c] transition">
                            <button 
                                onClick={() => toggleFaq(3)}
                                className="w-full p-4 text-left flex justify-between items-center font-bold text-sm tracking-wide text-gray-200 hover:text-[#00ccff]"
                            >
                                <span>IS IT FREE?</span>
                                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${activeFaq === 3 ? 'rotate-180 text-[#ff3399]' : ''}`} />
                            </button>
                            <AnimatePresence>
                                {activeFaq === 3 && (
                                    <motion.div 
                                        initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden px-4 pb-4 text-xs text-gray-400 leading-relaxed border-t border-white/5 pt-3 font-mono"
                                    >
                                        Affirmative. AJET-BOT operates on an open research build utilizing local gateway proxies and Groq developer tiers.
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-white/10 font-mono text-xs space-y-3">
                        <div className="text-[#00ccff] font-bold tracking-widest uppercase mb-2">DIAGNOSTICS HUD</div>
                        <div className="flex justify-between text-gray-400">
                            <span>DOCUMENT:</span>
                            <span className="text-white truncate max-w-[150px]">{session.name}</span>
                        </div>
                        <div className="flex justify-between text-gray-400">
                            <span>ENGINE:</span>
                            <span className="text-[#ff3399]">Groq LLaMA 3</span>
                        </div>
                        <div className="flex justify-between text-gray-400">
                            <span>LATENCY:</span>
                            <span className="text-green-400">~110ms</span>
                        </div>
                    </div>
                </motion.div>

            </main>
        </div>
    );
};

export default WorkspacePage;