import React, { useState, useEffect, useRef } from 'react';
// These imports depend on your files being in 'src/'
import { ProductivityAction, FocusFlowHistory } from './types';
import { generateProductivityOutput } from './services/geminiService';
import { ICONS, TEMPLATES } from './constants';
import HistoryItem from './components/HistoryItem';

const App: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeAction, setActiveAction] = useState<ProductivityAction | null>(null);
  const [error, setError] = useState('');
  const [history, setHistory] = useState<FocusFlowHistory[]>([]);
  const [copyStatus, setCopyStatus] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem('focusflow_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) { console.error("History data corrupted", e); }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('focusflow_history', JSON.stringify(history));
  }, [history]);

  const handleAction = async (action: ProductivityAction) => {
    if (!inputText.trim()) {
      setError('Please provide some input text to analyze.');
      return;
    }

    setIsLoading(true);
    setActiveAction(action);
    setError('');
    
    const result = await generateProductivityOutput(inputText, action);

    if (result.error) {
      setError(result.error);
    } else {
      setOutput(result.text);
      const newEntry: FocusFlowHistory = {
        id: crypto.randomUUID(),
        timestamp: Date.now(),
        input: inputText,
        output: result.text,
        action: action
      };
      setHistory(prev => [newEntry, ...prev]);
    }
    setIsLoading(false);
    setActiveAction(null);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopyStatus(true);
    setTimeout(() => setCopyStatus(false), 2000);
  };

  const onRestore = (item: FocusFlowHistory) => {
    setInputText(item.input);
    setOutput(item.output);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteHistoryItem = (id: string) => {
    setHistory(prev => prev.filter(item => item.id !== id));
  };

  const applyTemplate = (content: string) => {
    setInputText(content);
    setError('');
    textareaRef.current?.focus();
  };

  return (
    <div className="min-h-screen pb-32">
      {/* Dynamic Background */}
      <div className="fixed inset-0 -z-10 bg-brand-bg">
        <div className="absolute top-0 right-0 w-[60%] h-[60%] bg-indigo-500/5 blur-[140px] rounded-full translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-[50%] h-[50%] bg-purple-500/5 blur-[140px] rounded-full -translate-x-1/3 translate-y-1/3" />
      </div>

      <div className="max-w-[1100px] mx-auto pt-16 px-6">
        {/* Header - Premium Minimalist */}
        <header className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-indigo-600/30 ring-1 ring-white/10">
                <span className="text-white font-black text-2xl italic tracking-tighter">F</span>
              </div>
              <div>
                <h1 className="text-3xl font-extrabold tracking-tight text-white">FocusFlow <span className="text-indigo-500">AI</span></h1>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-[0.3em]">Cognitive Productivity Engine</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-8">
            <div className="flex flex-col items-end">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse-slow shadow-[0_0_10px_rgba(16,185,129,0.4)]" />
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">System Ready</span>
              </div>
              <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">{history.length} Sessions Persistent</p>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Workspace - Primary Column */}
          <main className="lg:col-span-8 space-y-10">
            
            {/* Input Surface */}
            <div className="glass-card rounded-[32px] overflow-hidden group transition-all duration-500 hover:border-white/10">
              <div className="p-8 md:p-10">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500">Working Canvas</h2>
                  <div className="flex items-center gap-4">
                    <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">Quick Start:</span>
                    <select 
                      onChange={(e) => applyTemplate(e.target.value)}
                      className="bg-white/5 border border-white/5 hover:bg-white/10 text-slate-400 text-[10px] font-black py-2 px-4 rounded-full outline-none cursor-pointer transition-all uppercase tracking-widest"
                      defaultValue=""
                    >
                      <option value="" disabled>Load Case</option>
                      {TEMPLATES.map(t => <option key={t.label} value={t.content}>{t.label}</option>)}
                    </select>
                  </div>
                </div>

                <div className="relative">
                  <textarea
                    ref={textareaRef}
                    className="w-full h-80 bg-transparent text-slate-100 text-lg md:text-xl placeholder:text-slate-800 border-none outline-none resize-none custom-scrollbar leading-relaxed mb-8 transition-all duration-300 focus:placeholder-transparent"
                    placeholder="Paste raw notes, meeting transcripts, or scattered thoughts here..."
                    value={inputText}
                    onChange={(e) => { setInputText(e.target.value); if(error) setError(''); }}
                  />
                  <div className="absolute bottom-0 right-0 py-2 px-4 bg-brand-bg/50 backdrop-blur rounded-lg border border-white/5">
                    <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">{inputText.length} Characters</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-10 border-t border-white/5">
                  {[
                    { id: ProductivityAction.SUMMARIZE, label: 'Summarize', icon: ICONS.Summarize },
                    { id: ProductivityAction.TASKS, label: 'Extract Tasks', icon: ICONS.Tasks },
                    { id: ProductivityAction.REWRITE, label: 'Rewrite', icon: ICONS.Rewrite },
                    { id: ProductivityAction.ACTION_PLAN, label: 'Action Plan', icon: ICONS.ActionPlan },
                  ].map(action => (
                    <button
                      key={action.id}
                      onClick={() => handleAction(action.id)}
                      disabled={isLoading}
                      className={`action-button relative overflow-hidden flex flex-col items-center justify-center gap-2 py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all border border-white/5 ${
                        isLoading && activeAction === action.id 
                          ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/20 ring-2 ring-indigo-500/50' 
                          : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white hover:border-white/20 disabled:opacity-20 active:bg-indigo-900/40'
                      }`}
                    >
                      {isLoading && activeAction === action.id && (
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] animate-[shimmer_1.5s_infinite]" />
                      )}
                      <div className="opacity-60">{action.icon}</div>
                      {action.label}
                    </button>
                  ))}
                </div>

                {error && (
                  <div className="mt-8 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-xs font-bold flex items-center gap-3 animate-in fade-in zoom-in-95">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
                    {error}
                  </div>
                )}
              </div>
            </div>

            {/* Output Intel Card */}
            {(output || isLoading) && (
              <div className="glass-card rounded-[40px] p-10 md:p-14 animate-in slide-in-from-bottom-12 duration-700 ease-out shadow-2xl relative">
                <div className="flex justify-between items-center mb-12 pb-8 border-b border-white/5">
                  <div className="flex items-center gap-4">
                    <div className="w-3 h-3 rounded-full bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.6)] animate-pulse" />
                    <div>
                      <h3 className="text-xs font-black uppercase tracking-[0.3em] text-slate-400 mb-1">Generated Intelligence</h3>
                      <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">Model: Gemini 3 Flash-Preview</p>
                    </div>
                  </div>
                  {output && !isLoading && (
                    <button 
                      onClick={() => copyToClipboard(output)}
                      className="flex items-center gap-3 text-[11px] font-black uppercase tracking-widest text-indigo-400 hover:text-white bg-indigo-500/10 hover:bg-indigo-600 px-6 py-3 rounded-full transition-all active:scale-95 shadow-lg shadow-indigo-600/5 border border-indigo-500/20"
                    >
                      {copyStatus ? 'Copied to Clipboard' : 'Copy Result'}
                    </button>
                  )}
                </div>
                
                {isLoading ? (
                  <div className="py-24 flex flex-col items-center justify-center space-y-8">
                    <div className="w-24 h-[1px] bg-white/10 rounded-full overflow-hidden relative">
                      <div className="absolute inset-0 bg-indigo-500 translate-x-[-100%] animate-[shimmer_1.2s_infinite]" />
                    </div>
                    <p className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.5em] animate-pulse">Structuring Clarity...</p>
                  </div>
                ) : (
                  <div className="prose prose-invert prose-indigo max-w-none">
                    <div className="text-xl md:text-2xl text-slate-200 whitespace-pre-wrap leading-[1.8] font-medium selection:bg-indigo-500/50">
                      {output}
                    </div>
                  </div>
                )}

                {/* Authority Signature */}
                {!isLoading && (
                  <div className="mt-16 pt-8 border-t border-white/5 flex flex-wrap gap-12 text-slate-500">
                    <div>
                      <p className="text-[9px] font-black uppercase tracking-widest mb-2">Confidence Score</p>
                      <p className="text-sm font-bold text-slate-400 tracking-tighter italic">High Priority Accuracy</p>
                    </div>
                    <div>
                      <p className="text-[9px] font-black uppercase tracking-widest mb-2">Intent Detection</p>
                      <p className="text-sm font-bold text-slate-400 tracking-tighter italic">Automatic Contextualization</p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </main>

          {/* Sidebar - Context & Persistence */}
          <aside className="lg:col-span-4 space-y-12">
            
            {/* History Column */}
            <div className="space-y-6">
              <div className="flex items-center justify-between px-2">
                <h2 className="text-[11px] font-black text-white uppercase tracking-[0.4em]">Timeline</h2>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-black text-slate-600 bg-white/5 px-3 py-1 rounded-lg uppercase tracking-widest">{history.length} Saved</span>
                </div>
              </div>

              <div className="space-y-4 max-h-[800px] overflow-y-auto pr-2 custom-scrollbar">
                {history.length === 0 ? (
                  <div className="bg-white/[0.02] border border-dashed border-white/10 rounded-[32px] p-12 text-center">
                    <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-700">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                    </div>
                    <p className="text-slate-600 text-[10px] font-bold uppercase tracking-widest leading-loose">
                      Your intelligence timeline<br/>will appear here.
                    </p>
                  </div>
                ) : (
                  history.map(item => (
                    <HistoryItem 
                      key={item.id} 
                      item={item} 
                      onDelete={deleteHistoryItem}
                      onCopy={copyToClipboard}
                      onRestore={onRestore}
                    />
                  ))
                )}
              </div>
              
              {history.length > 3 && (
                <button 
                  onClick={() => { if(confirm('Purge all sessions?')) setHistory([]) }}
                  className="w-full py-5 text-[10px] font-black text-slate-600 hover:text-red-500 hover:bg-red-500/5 rounded-2xl transition-all uppercase tracking-widest"
                >
                  Purge Intelligence History
                </button>
              )}
            </div>

            {/* Recruiter Trust Badge */}
            <div className="bg-gradient-to-br from-[#0F1219] to-[#05070A] border border-indigo-500/20 rounded-[40px] p-10 shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-6 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity pointer-events-none">
                <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
              </div>
              <h4 className="text-white font-black text-sm uppercase tracking-widest mb-4">Recruiter Fast-Track</h4>
              <p className="text-slate-400 text-[11px] font-semibold leading-relaxed mb-8 group-hover:text-slate-200 transition-colors">
                This system demonstrates engineering excellence: React 19 architecture, real-time AI inference, and persistent local state. Built for scale.
              </p>
              <div className="flex flex-wrap gap-2">
                {['React 19', 'TypeScript', 'Gemini AI', 'SaaS UX'].map(t => (
                  <span key={t} className="text-[9px] font-black text-indigo-400 bg-indigo-500/10 px-3 py-1.5 rounded-xl uppercase tracking-widest border border-indigo-500/10">{t}</span>
                ))}
              </div>
            </div>

            {/* AI Transparency Card */}
            <div className="p-8 bg-white/5 rounded-[32px] border border-white/5">
              <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Generation Integrity</h5>
              <div className="space-y-3">
                <div className="flex justify-between text-[10px] font-bold">
                  <span className="text-slate-600 uppercase">Provider</span>
                  <span className="text-slate-400">Google AI Studio</span>
                </div>
                <div className="flex justify-between text-[10px] font-bold">
                  <span className="text-slate-600 uppercase">Temp</span>
                  <span className="text-slate-400">0.7 Optimized</span>
                </div>
                <div className="flex justify-between text-[10px] font-bold">
                  <span className="text-slate-600 uppercase">Policy</span>
                  <span className="text-slate-400">On-Device Cache</span>
                </div>
              </div>
              <p className="mt-6 text-[9px] text-slate-600 font-medium leading-relaxed italic">
                FocusFlow uses intent-driven prompts to ensure accuracy and structural clarity in every output.
              </p>
            </div>
          </aside>
        </div>

        {/* Brand Footer */}
        <footer className="mt-40 pb-20 border-t border-white/5 pt-20 text-center space-y-10">
          <div className="flex items-center justify-center gap-6">
            <div className="h-[1px] w-12 bg-white/5" />
            <p className="text-[11px] font-black text-slate-800 uppercase tracking-[0.8em]">FocusFlow Intelligence Systems</p>
            <div className="h-[1px] w-12 bg-white/5" />
          </div>
          
          <div className="max-w-xl mx-auto space-y-4">
            <p className="text-xs text-slate-500 font-medium opacity-60 leading-relaxed">
              Designed and engineered for high-performance productivity. FocusFlow leverages Google's Gemini models to bridge the gap between unstructured chaos and actionable clarity.
            </p>
            <div className="flex items-center justify-center gap-8 text-[10px] font-black text-slate-600 uppercase tracking-widest">
              <span className="hover:text-white transition-colors cursor-pointer">Built with Gemini AI</span>
              <span className="hover:text-white transition-colors cursor-pointer">SaaS Standard UX</span>
              <span className="hover:text-white transition-colors cursor-pointer">&copy; 2026 FocusFlow</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;