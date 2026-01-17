import React from 'react';
import { ChevronLeft, ListChecks, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import notesData from '../../data/notes.json';

const StructuredNotes = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen p-6 md:p-12 max-w-5xl mx-auto animate-fade-in">
            <div className="flex justify-between items-center mb-12">
                <button
                    onClick={() => navigate('/student')}
                    className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                >
                    <ChevronLeft size={20} /> Back
                </button>
                <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                    <input
                        type="text"
                        placeholder="Search notes..."
                        className="bg-white/5 border border-white/10 rounded-full pl-12 pr-6 py-2 focus:outline-none focus:border-primary w-64"
                    />
                </div>
            </div>

            <header className="mb-12 animate-slide-up">
                <div className="flex items-center gap-4 mb-4">
                    <ListChecks className="text-primary" size={32} />
                    <h1 className="text-4xl font-bold">Structured Notes</h1>
                </div>
                <p className="text-gray-400">Hierarchical breakdown of Quantum Mechanics Foundations.</p>
            </header>

            <div className="space-y-8">
                {notesData.map((section, idx) => (
                    <div
                        key={idx}
                        className={`group animate-slide-up delay-${(idx + 1) * 100}`}
                    >
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center font-bold text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                {idx + 1}
                            </div>
                            <h2 className="text-2xl font-bold">{section.title}</h2>
                        </div>

                        <div className="ml-14 grid gap-4 border-l-2 border-white/5 pl-8">
                            {section.points.map((point, pIdx) => (
                                <div key={pIdx} className="relative py-2">
                                    <div className="absolute -left-[37px] top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white/10 group-hover:bg-primary/50 transition-colors" />
                                    <p className="text-lg text-gray-300 group-hover:text-white transition-colors">{point}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default StructuredNotes;
