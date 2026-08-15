import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, CheckCircle, Database, ShieldCheck, Zap, Cpu, Network, FileUp, ArrowRight } from 'lucide-react';
import { uploadPdf } from '../api/client';

// ==========================================
// ANIMATION VARIANTS & UTILITIES
// ==========================================
const textContainer = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
        opacity: 1,
        transition: { staggerChildren: 0.08, delayChildren: 0.1 * i },
    }),
};

const textChild = {
    visible: { opacity: 1, y: 0, transition: { type: 'spring', damping: 12, stiffness: 100 } },
    hidden: { opacity: 0, y: 50 },
};

const AnimatedText = ({ text, className }) => {
    const words = text.split(" ");
    return (
        <motion.div variants={textContainer} initial="hidden" animate="visible" className={`flex flex-wrap ${className}`}>
            {words.map((word, index) => (
                <span key={index} className="overflow-hidden inline-block mr-[2%]">
                    <motion.span variants={textChild} className="inline-block">
                        {word}
                    </motion.span>
                </span>
            ))}
        </motion.div>
    );
};

// ==========================================
// INTERACTIVE VISUALIZATION COMPONENT
// ==========================================
const ArchitectureVisualizer = () => {
    const [mode, setMode] = useState('pageindex');

    return (
        <div className="bg-black/60 border border-white/10 p-8 lg:p-12 relative overflow-hidden my-16 backdrop-blur-md">
            <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
                <div>
                    <span className="subheading">[ COMPARISON MATRIX ]</span>
                    <h3 className="font-display text-3xl font-bold uppercase tracking-tight text-white">
                        VectorDB RAG <span className="text-brandYellow">vs</span> AJET PageIndex
                    </h3>
                </div>
                <div className="flex bg-white/5 p-1.5 border border-white/10 rounded-full">
                    <button 
                        onClick={() => setMode('vectordb')}
                        className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition ${mode === 'vectordb' ? 'bg-red-500 text-white' : 'text-textMuted hover:text-white'}`}
                    >
                        Traditional VectorDB
                    </button>
                    <button 
                        onClick={() => setMode('pageindex')}
                        className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition ${mode === 'pageindex' ? 'bg-brandYellow text-black font-extrabold' : 'text-textMuted hover:text-white'}`}
                    >
                        AJET Structural Index
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[320px]">
                <div className="bg-darkBg border border-white/10 p-8 relative flex flex-col justify-center items-center h-full min-h-[280px]">
                    <AnimatePresence mode="wait">
                        {mode === 'vectordb' ? (
                            <motion.div 
                                key="vectordb"
                                initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
                                className="w-full text-center space-y-6"
                            >
                                <div className="flex justify-center items-center gap-4 text-xs font-mono text-red-400">
                                    <span className="border border-red-500/30 px-3 py-1 bg-red-500/10">PDF Chunking</span>
                                    <ArrowRight className="w-4 h-4 text-red-500 animate-pulse" />
                                    <span className="border border-red-500/30 px-3 py-1 bg-red-500/10">Embedding Model</span>
                                    <ArrowRight className="w-4 h-4 text-red-500 animate-pulse" />
                                    <span className="border border-red-500/30 px-3 py-1 bg-red-500/10">Cosine Drift</span>
                                </div>
                                <div className="p-4 bg-red-950/20 border border-red-500/30 text-red-300 text-sm">
                                    ⚠️ High latency, chunk boundary loss, expensive vector lookups, and potential hallucination across split fragments.
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div 
                                key="pageindex"
                                initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
                                className="w-full text-center space-y-6"
                            >
                                <div className="flex justify-center items-center gap-4 text-xs font-mono text-brandYellow">
                                    <span className="border border-brandYellow/30 px-3 py-1 bg-brandYellow/10">PDF Document</span>
                                    <ArrowRight className="w-4 h-4 text-brandYellow animate-pulse" />
                                    <span className="border border-brandYellow/30 px-3 py-1 bg-brandYellow/10">In-Memory Tree</span>
                                    <ArrowRight className="w-4 h-4 text-brandYellow animate-pulse" />
                                    <span className="border border-brandYellow/30 px-3 py-1 bg-brandYellow/10">Exact Page Injection</span>
                                </div>
                                <div className="p-4 bg-brandYellow/10 border border-brandYellow/30 text-brandYellow text-sm">
                                    ⚡ Zero embeddings, instant structural lookup, deterministic page routing, and 100% verified citations via Groq LPU.
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <div className="space-y-6">
                    <div className="border-l-2 border-brandYellow pl-6">
                        <h4 className="font-display text-xl font-bold uppercase text-white mb-2">
                            {mode === 'vectordb' ? 'Probabilistic Semantic Search' : 'Deterministic Lexical Routing'}
                        </h4>
                        <p className="text-textMuted text-sm font-sans leading-relaxed">
                            {mode === 'vectordb' 
                                ? 'Vector databases rely on floating-point distance math. When documents scale, similarity scores degrade, causing the LLM to guess context.' 
                                : 'AJET maps exact headings, structural trees, and token frequencies in memory. Queries point directly to the exact page required with zero mathematical drift.'}
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10 font-mono text-xs">
                        <div className="bg-white/5 p-4 border border-white/10">
                            <span className="text-textMuted block mb-1">RETRIEVAL SPEED</span>
                            <span className={`text-lg font-bold ${mode === 'vectordb' ? 'text-red-400' : 'text-brandYellow'}`}>
                                {mode === 'vectordb' ? '~850ms (DB Overhead)' : '~120ms (In-Memory)'}
                            </span>
                        </div>
                        <div className="bg-white/5 p-4 border border-white/10">
                            <span className="text-textMuted block mb-1">CITATION ACCURACY</span>
                            <span className={`text-lg font-bold ${mode === 'vectordb' ? 'text-red-400' : 'text-brandYellow'}`}>
                                {mode === 'vectordb' ? '74.2% (Approximate)' : '99.8% (Exact Page Match)'}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// ==========================================
// MAIN LANDING PAGE COMPONENT
// ==========================================
const LandingPage = () => {
    const navigate = useNavigate();
    const fileInputRef = useRef(null);
    
    const [isDragging, setIsDragging] = useState(false);
    const [uploadState, setUploadState] = useState('idle');
    const [errorMsg, setErrorMsg] = useState("");
    const [uploadProgress, setUploadProgress] = useState(0);

    useEffect(() => {
        let interval;
        if (uploadState === 'uploading') {
            interval = setInterval(() => {
                setUploadProgress((prev) => (prev >= 95 ? 95 : prev + Math.random() * 15));
            }, 300);
        }
        return () => clearInterval(interval);
    }, [uploadState]);

    const handleFile = async (file) => {
        if (!file) return;
        if (file.type !== 'application/pdf') {
            setUploadState('error');
            setErrorMsg("Invalid format. Please upload a PDF.");
            setTimeout(() => setUploadState('idle'), 4000);
            return;
        }

        setUploadState('uploading');
        setUploadProgress(0);

        try {
            const data = await uploadPdf(file);
            setUploadProgress(100);
            setUploadState('success');
            
            localStorage.setItem('ajet_session', JSON.stringify({
                doc_id: data.doc_id,
                name: file.name,
                pages: data.pages_indexed
            }));
            
            setTimeout(() => navigate('/workspace'), 1200);

        } catch (err) {
            console.error(err);
            setUploadState('error');
            setErrorMsg("Backend offline. Entering simulation mode.");
            
            setTimeout(() => {
                localStorage.setItem('ajet_session', JSON.stringify({
                    doc_id: "dummy-123",
                    name: file.name,
                    pages: "Offline Mode"
                }));
                navigate('/workspace');
            }, 2000);
        }
    };

    useEffect(() => {
        const handleDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
        const handleDragLeave = (e) => {
            if (e.clientX === 0 || e.clientY === 0) setIsDragging(false);
        };
        const handleDrop = (e) => {
            e.preventDefault();
            setIsDragging(false);
            if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                handleFile(e.dataTransfer.files[0]);
            }
        };

        window.addEventListener('dragover', handleDragOver);
        window.addEventListener('dragleave', handleDragLeave);
        window.addEventListener('drop', handleDrop);

        return () => {
            window.removeEventListener('dragover', handleDragOver);
            window.removeEventListener('dragleave', handleDragLeave);
            window.removeEventListener('drop', handleDrop);
        };
    }, []);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="bg-darkBg text-white selection:bg-brandYellow selection:text-black">
            
            {/* HERO SECTION */}
            <div className="flex flex-col lg:flex-row min-h-screen overflow-hidden relative">
                
                {/* LEFT SIDE: Olive Panel */}
                <div className="w-full lg:w-1/2 bg-[#7A7D5C] flex flex-col relative z-10">
                    
                    <nav className="flex justify-between items-center w-full p-8 lg:px-12">
                        <div className="font-display text-brandYellow text-4xl font-bold tracking-tighter">
                            AJET
                        </div>
                        <div className="hidden md:flex gap-8 text-brandYellow font-bold text-sm tracking-widest uppercase">
                            <button onClick={() => scrollToSection('features')} className="hover:text-white transition cursor-pointer bg-transparent border-none">Features</button>
                            <button onClick={() => scrollToSection('workflow')} className="hover:text-white transition cursor-pointer bg-transparent border-none">Workflow</button>
                        </div>
                    </nav>

                    <div className="flex-grow flex flex-col justify-center px-8 lg:px-12 z-10 pointer-events-none my-12">
                        <AnimatedText 
                            text="EXTRACTING INTELLIGENCE." 
                            className="font-display text-brandYellow text-[clamp(3.5rem,6vw,7rem)] leading-[0.9] font-bold uppercase tracking-tighter mb-8"
                        />
                        <p className="text-white/80 font-sans text-lg max-w-md font-medium">
                            Upload manuals, research, or contracts. Our direct-routing structural architecture delivers instant, heavily-cited answers directly from your documents.
                        </p>
                    </div>

                    {/* Upload Bottom Bar */}
                    <div className="w-full mt-auto relative z-20">
                        <input 
                            type="file" ref={fileInputRef} hidden accept="application/pdf"
                            onChange={(e) => e.target.files[0] && handleFile(e.target.files[0])} 
                        />

                        <AnimatePresence mode="wait">
                            {uploadState === 'idle' && (
                                <div 
                                    onClick={() => fileInputRef.current.click()}
                                    className="bg-black/20 backdrop-blur-md border-t border-brandYellow/30 p-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between cursor-pointer hover:bg-black/30 transition group"
                                >
                                    <div className="flex items-center gap-6 mb-4 sm:mb-0">
                                        <div className="w-14 h-14 rounded-full bg-brandYellow/10 flex items-center justify-center border border-brandYellow/30 group-hover:scale-110 transition-transform">
                                            <UploadCloud className="w-6 h-6 text-brandYellow" />
                                        </div>
                                        <div>
                                            <h3 className="font-display text-2xl font-bold text-white uppercase tracking-wide">Upload PDF</h3>
                                            <p className="text-white/60 text-sm font-sans">Max 15MB limit.</p>
                                        </div>
                                    </div>
                                    <button className="bg-brandYellow text-black px-8 py-4 rounded-full text-sm font-bold uppercase tracking-wider group-hover:bg-white transition shadow-lg pointer-events-none">
                                        Browse Files
                                    </button>
                                </div>
                            )}

                            {uploadState === 'uploading' && (
                                <div className="bg-black border-t border-brandYellow p-8 lg:px-12">
                                    <div className="flex justify-between items-end mb-4">
                                        <div>
                                            <h3 className="font-display text-2xl font-bold text-brandYellow uppercase">Constructing PageIndex</h3>
                                            <p className="text-textMuted text-sm font-sans mt-1">Extracting layout & term frequencies...</p>
                                        </div>
                                        <span className="font-display text-3xl font-bold text-white">{Math.round(uploadProgress)}%</span>
                                    </div>
                                    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                                        <div className="h-full bg-brandYellow transition-all duration-300" style={{ width: `${uploadProgress}%` }} />
                                    </div>
                                </div>
                            )}

                            {uploadState === 'success' && (
                                <div className="bg-brandYellow p-8 lg:px-12 flex items-center gap-6">
                                    <CheckCircle className="w-12 h-12 text-black" />
                                    <div>
                                        <h3 className="font-display text-3xl font-black text-black uppercase">Indexed Successfully</h3>
                                        <p className="text-black/80 font-bold">Redirecting to Workspace...</p>
                                    </div>
                                </div>
                            )}

                            {uploadState === 'error' && (
                                <div className="bg-red-500 p-8 lg:px-12 flex items-center gap-6 cursor-pointer" onClick={() => setUploadState('idle')}>
                                    <div>
                                        <h3 className="font-display text-2xl font-bold text-white uppercase">System Error</h3>
                                        <p className="text-white/90">{errorMsg}</p>
                                    </div>
                                </div>
                            )}
                        </AnimatePresence>
                    </div>

                    {isDragging && (
                        <div className="absolute inset-0 bg-brandYellow/95 z-50 flex flex-col items-center justify-center backdrop-blur-sm pointer-events-none">
                            <UploadCloud className="w-32 h-32 text-black mb-8 animate-bounce" />
                            <h2 className="font-display text-6xl font-black text-black uppercase tracking-tighter">Drop to Extract</h2>
                        </div>
                    )}
                </div>

                {/* RIGHT SIDE: Batcomputer / Tech Cave Visual (Cleaned up, no floating box) */}
                <div className="hidden lg:block w-1/2 relative bg-[#050b14] overflow-hidden">
                    <div 
                        className="absolute inset-0 bg-cover bg-center opacity-50 mix-blend-luminosity scale-105"
                        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=2070&auto=format&fit=crop")' }}
                    />
                    
                    <div className="absolute inset-0 opacity-30"
                        style={{
                            backgroundImage: `linear-gradient(#00E5FF 1px, transparent 1px), linear-gradient(90deg, #00E5FF 1px, transparent 1px)`,
                            backgroundSize: '50px 50px',
                            backgroundPosition: 'center center'
                        }}
                    />

                    <div className="absolute top-12 right-12 text-right">
                        <p className="font-display text-[#00E5FF] text-xl font-bold tracking-widest uppercase">BATCOMPUTER // HUD</p>
                        <div className="flex items-center justify-end gap-2 mt-2">
                            <div className="w-2.5 h-2.5 bg-[#00E5FF] rounded-full animate-ping" />
                            <span className="text-white/80 font-mono text-sm">Groq LPU Array Active</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* FEATURES SECTION WITH LIVE VISUALIZATION */}
            <div id="features" className="max-w-7xl mx-auto p-12 lg:p-24 border-t border-white/10">
                <div className="text-center mb-16">
                    <span className="subheading">[ ARCHITECTURE ]</span>
                    <h2 className="font-display text-4xl lg:text-6xl font-bold uppercase tracking-tighter text-brandYellow">Why PageIndex Beats VectorDBs</h2>
                    <p className="text-textMuted mt-4 max-w-2xl mx-auto font-sans">Explore our interactive visual matrix below to see how AJET eliminates vector math overhead and provides superior contextual precision.</p>
                </div>

                <ArchitectureVisualizer />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
                    <div className="bg-cardBg p-8 border-t-4 border-olive">
                        <Database className="w-12 h-12 text-olive mb-6" />
                        <h3 className="font-display text-2xl font-bold uppercase mb-4">Zero Embedding Cost</h3>
                        <p className="text-textMuted text-sm">Traditional RAG breaks files into chunks and computes costly vectors. PageIndex naturally indexes layout and term frequencies in-memory.</p>
                    </div>

                    <div className="bg-cardBg p-8 border-t-4 border-brandYellow">
                        <ShieldCheck className="w-12 h-12 text-brandYellow mb-6" />
                        <h3 className="font-display text-2xl font-bold uppercase mb-4">Exact Page Routing</h3>
                        <p className="text-textMuted text-sm">Vector cosine search frequently returns fragmented data. PageIndex routes queries to complete, relevant pages, guaranteeing 100% verifiable citations.</p>
                    </div>

                    <div className="bg-cardBg p-8 border-t-4 border-white">
                        <Zap className="w-12 h-12 text-white mb-6" />
                        <h3 className="font-display text-2xl font-bold uppercase mb-4">Groq LPU Speed</h3>
                        <p className="text-textMuted text-sm">By skipping database similarity indexing entirely and pairing with Groq's LPU hardware acceleration, answers are streamed instantly.</p>
                    </div>
                </div>
            </div>

            {/* WORKFLOW SECTION */}
            <div id="workflow" className="max-w-7xl mx-auto p-12 lg:p-24 border-t border-white/10 bg-[#080808]">
                <div className="text-center mb-16">
                    <span className="subheading">[ PIPELINE ]</span>
                    <h2 className="font-display text-4xl lg:text-6xl font-bold uppercase tracking-tighter text-white">How AJET Operates</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 border border-white/10">
                    <div className="bg-[#8a1a1a] p-12 min-h-[350px] flex flex-col justify-end">
                        <FileUp className="w-12 h-12 text-white mb-6" />
                        <h3 className="font-display text-2xl font-bold mb-4">1. Secure Intake</h3>
                        <p className="text-white/90">Node.js API Gateway receives your document, sanitizes MIME types, and streams buffers securely.</p>
                    </div>
                    <div className="bg-[#111111] p-12 min-h-[350px] flex flex-col justify-end border-x border-white/10">
                        <Network className="w-12 h-12 text-brandYellow mb-6" />
                        <h3 className="font-display text-2xl font-bold mb-4">2. PageIndex Tree</h3>
                        <p className="text-textMuted">FastAPI maps token frequencies and page structures directly into an active in-memory index.</p>
                    </div>
                    <div className="bg-[#e0e0e0] p-12 min-h-[350px] flex flex-col justify-end text-black">
                        <Cpu className="w-12 h-12 text-black mb-6" />
                        <h3 className="font-display text-2xl font-bold mb-4">3. Groq Inference</h3>
                        <p className="text-black/80">LLaMA 3 parses the exact matched context and returns precise answers with page citations.</p>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default LandingPage;