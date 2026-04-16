import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from '@google/genai';
import Markdown from 'react-markdown';
import { 
  Search, 
  ChevronRight, 
  Star, 
  Clock, 
  BarChart3, 
  BookOpen, 
  AlertCircle,
  Download,
  Filter,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  Sparkles,
  LoaderCircle
} from 'lucide-react';
import { ICT_DATA, Unit, Topic, Question, Tier } from './data';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const TierBadge = ({ tier }: { tier: Tier }) => {
  const styles = {
    S: "bg-accent-red text-white",
    A: "bg-accent-orange text-white",
    B: "bg-accent-teal text-white"
  };
  const labels = {
    S: "S-Tier",
    A: "A-Tier",
    B: "B-Tier"
  };
  return (
    <span className={`px-2 py-0.5 rounded-sm text-[10px] font-black uppercase tracking-tight ${styles[tier]}`}>
      {labels[tier]}
    </span>
  );
};

export default function App() {
  const [selectedUnit, setSelectedUnit] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  // AI State
  const [aiResponses, setAiResponses] = useState<Record<string, { loading: boolean; text?: string; error?: string }>>({});

  const allTopics = useMemo(() => ICT_DATA.flatMap(u => u.topics), []);
  
  const filteredTopics = useMemo(() => {
    if (!searchQuery) return allTopics;
    return allTopics.filter(t => 
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.questions.some(q => q.text.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [searchQuery, allTopics]);

  const stats = useMemo(() => {
    const totalQuestions = allTopics.reduce((acc, t) => acc + t.questions.length, 0);
    const sTierCount = allTopics.filter(t => t.tier === 'S').length;
    return { 
      totalQuestions, 
      sTierCount,
      units: ICT_DATA.map(unit => ({
        title: unit.title.split(':')[0],
        count: unit.topics.reduce((acc, t) => acc + t.questions.length, 0),
        weight: Math.round((unit.topics.reduce((acc, t) => acc + t.questions.length, 0) / allTopics.reduce((acc, t) => acc + t.questions.length, 0)) * 100)
      }))
    };
  }, [allTopics]);

  const handleAskAI = async (question: Question) => {
    if (aiResponses[question.id]?.loading) return;
    
    setAiResponses(prev => ({
      ...prev,
      [question.id]: { loading: true }
    }));

    try {
      const prompt = `You are an expert ICT (Information and Communication Technology) professor reviewing for final exams.
Answer the following exam question. Keep your answer highly structured, using bullet points or bold text where necessary to make it easy to memorize.
The question is worth ${question.marks} marks, so provide enough detail and depth to achieve full points.
      
Question: ${question.text}
Marks: ${question.marks}`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
      });

      setAiResponses(prev => ({
        ...prev,
        [question.id]: { loading: false, text: response.text }
      }));
    } catch (error) {
      console.error(error);
      setAiResponses(prev => ({
        ...prev,
        [question.id]: { loading: false, error: 'Failed to fetch AI answer. Try again.' }
      }));
    }
  };

  return (
    <div className="min-h-screen bg-bg text-ink p-6 md:p-10 max-w-[1200px] mx-auto overflow-x-hidden">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 border-b-4 border-ink pb-4 gap-4">
        <div>
          <span className="bg-accent-red text-white text-xs font-bold px-3 py-1 rounded-sm uppercase mb-3 inline-block">
            2 Days Remaining
          </span>
          <h1 className="text-5xl md:text-7xl bold-heading -ml-1">ICT EXAM MASTER</h1>
        </div>
        <div className="md:text-right">
          <p className="font-extrabold text-sm uppercase">Syllabus Core 2024</p>
          <p className="text-xs font-medium uppercase opacity-60">Prev 5-Year Analysis</p>
        </div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-[1fr_2.5fr] gap-10 items-start">
        {/* Sidebar Stats */}
        <section className="flex flex-col gap-8 h-full">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/40 w-4 h-4" />
            <input 
              type="text"
              placeholder="QUICK SEARCH..."
              className="w-full pl-10 pr-4 py-3 bg-white border-2 border-ink focus:outline-none focus:bg-white text-xs font-bold uppercase placeholder:text-ink/30 transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="stats-th">Section</th>
                <th className="stats-th text-center">Items</th>
                <th className="stats-th text-right">Weight</th>
              </tr>
            </thead>
            <tbody>
              {stats.units.map((u, i) => (
                <tr key={i} className="group">
                  <td className="stats-td font-bold group-hover:bg-grey-light transition-colors">{u.title}</td>
                  <td className="stats-td text-center">{u.count}</td>
                  <td className="stats-td text-right font-black"><strong>{u.weight}%</strong></td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="bg-ink text-white p-6 mt-auto">
            <h3 className="text-[10px] tracking-[0.2em] font-bold opacity-60 uppercase mb-2">Total Database Questions</h3>
            <div className="text-3xl font-black uppercase">{stats.totalQuestions} Items</div>
            <p className="text-[10px] mt-4 opacity-70">Mapped from 5-Year Papers (2019-2023)</p>
          </div>

          <div className="flex flex-wrap gap-4 pt-4 border-t-2 border-ink/10">
            <div className="flex items-center gap-2 text-[10px] font-black uppercase">
              <span className="w-4 h-4 rounded-sm bg-accent-red flex items-center justify-center text-white text-[8px]">S</span>
              Critical
            </div>
            <div className="flex items-center gap-2 text-[10px] font-black uppercase">
              <span className="w-4 h-4 rounded-sm bg-accent-orange flex items-center justify-center text-white text-[8px]">A</span>
              Recurring
            </div>
            <div className="flex items-center gap-2 text-[10px] font-black uppercase">
              <span className="w-4 h-4 rounded-sm bg-accent-teal flex items-center justify-center text-white text-[8px]">B</span>
              Supporting
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="space-y-8">
          <div className="flex flex-wrap gap-2 mb-8 border-b-2 border-ink/10 pb-6">
            <button 
              onClick={() => setSelectedUnit(null)}
              className={`px-4 py-2 text-[10px] font-black uppercase border-2 transition-all ${selectedUnit === null ? 'bg-ink text-white border-ink' : 'bg-white text-ink border-ink hover:bg-grey-light'}`}
            >
              Overview
            </button>
            {ICT_DATA.map(unit => (
              <button 
                key={unit.id}
                onClick={() => setSelectedUnit(unit.id)}
                className={`px-4 py-2 text-[10px] font-black uppercase border-2 transition-all ${selectedUnit === unit.id ? 'bg-ink text-white border-ink' : 'bg-white text-ink border-ink hover:bg-grey-light'}`}
              >
                Unit {unit.id}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-6">
            <AnimatePresence mode="wait">
              {(selectedUnit ? ICT_DATA.filter(u => u.id === selectedUnit) : ICT_DATA).flatMap(unit => 
                unit.topics.map(topic => (
                  <motion.article 
                    key={topic.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="brutal-card group hover:shadow-[6px_6px_0px_#111111] transition-all"
                  >
                    <span className="text-6xl font-black absolute right-4 top-2 opacity-10 select-none">0{unit.id}</span>
                    <div className="flex items-center gap-3 mb-6 border-b-4 border-ink pb-2 w-fit pr-12 relative z-10">
                      <span className="font-black text-xl uppercase tracking-tight">
                        {topic.title}
                      </span>
                      <TierBadge tier={topic.tier} />
                    </div>
                    
                    <ul className="space-y-6 relative z-10">
                      {topic.questions.map((q, i) => (
                        <li key={i} className="flex flex-col gap-2 pb-4 border-b border-dashed border-grey-mid last:border-0 last:pb-0">
                          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                            <span className="text-sm font-bold leading-snug break-words max-w-full md:max-w-[70%]">{q.text}</span>
                            
                            <div className="flex flex-wrap items-center gap-2 flex-shrink-0">
                                <span className="px-2 py-1 bg-ink text-white text-[10px] font-black uppercase rounded-sm border border-ink">
                                  Marks: {q.marks}
                                </span>
                                <span className={`px-2 py-1 text-[10px] font-black uppercase rounded-sm border ${
                                  topic.tier === 'S' ? 'bg-accent-red/10 text-accent-red border-accent-red' : 
                                  topic.tier === 'A' ? 'bg-accent-orange/10 text-accent-orange border-accent-orange' : 
                                  'bg-accent-teal/10 text-accent-teal border-accent-teal'
                                }`}>
                                  Apps: {q.years.length}x
                                </span>
                                
                                <button
                                  onClick={() => handleAskAI(q)}
                                  disabled={aiResponses[q.id]?.loading}
                                  className="flex items-center gap-1 px-3 py-1 bg-yellow-300 text-ink text-[10px] font-black uppercase border border-ink hover:bg-yellow-400 disabled:opacity-50 transition-colors shadow-[2px_2px_0px_#111111] active:shadow-none active:translate-x-[2px] active:translate-y-[2px]"
                                >
                                  {aiResponses[q.id]?.loading ? (
                                    <>
                                      <LoaderCircle className="w-3 h-3 animate-spin" /> THINKING...
                                    </>
                                  ) : (
                                    <>
                                      <Sparkles className="w-3 h-3" /> ASK AI
                                    </>
                                  )}
                                </button>
                            </div>
                          </div>

                          {/* AI Response Box */}
                          <AnimatePresence>
                            {aiResponses[q.id]?.text && !aiResponses[q.id]?.loading && (
                              <motion.div 
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="mt-3 bg-yellow-50 border-2 border-ink p-4 text-sm w-full overflow-hidden"
                              >
                                <div className="text-[10px] font-black uppercase text-ink/50 mb-2 flex items-center gap-2 border-b border-ink/20 pb-2">
                                  <Sparkles className="w-3 h-3" />
                                  Gemini AI Answer Generation
                                </div>
                                <div className="markdown-body prose prose-sm prose-slate max-w-none text-ink font-sans">
                                  <Markdown>{aiResponses[q.id].text}</Markdown>
                                </div>
                              </motion.div>
                            )}
                            {aiResponses[q.id]?.error && !aiResponses[q.id]?.loading && (
                              <motion.div 
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="mt-3 bg-red-50 border-2 border-accent-red text-accent-red p-3 text-[11px] font-bold"
                              >
                                {aiResponses[q.id].error}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </li>
                      ))}
                    </ul>
                  </motion.article>
                ))
              )}
            </AnimatePresence>
          </div>
        </section>
      </main>

      <footer className="mt-20 border-t-2 border-ink pt-6 flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-ink/40">
        <div>© 2024 DEPT. EEE IU</div>
        <div>STAY FOCUSED. 2 DAYS REMAIN.</div>
      </footer>
    </div>
  );
}

