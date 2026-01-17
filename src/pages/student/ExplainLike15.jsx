import React from 'react';
import { ChevronLeft, Zap, MessageCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import explainData from '../../data/explain15.json';

const ExplainLike15 = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen p-6 md:p-12 max-w-4xl mx-auto animate-fade-in">
            <button
                onClick={() => navigate('/student')}
                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-10"
            >
                <ChevronLeft size={20} /> Back to Dashboard
            </button>

            <div
                className="space-y-8"
            >
                <div className="flex items-center gap-6 mb-12 animate-slide-up">
                    <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center text-primary">
                        <Zap size={32} />
                    </div>
                    <div>
                        <h1 className="text-4xl font-bold">ELI15</h1>
                        <p className="text-gray-400">Explain Like I'm 15 • Complex concepts made simple.</p>
                    </div>
                </div>

                <div className="grid gap-6">
                    <div className="flex gap-4 items-start animate-slide-up delay-200">
                        <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                            <span className="font-bold">Q</span>
                        </div>
                        <div className="glass p-6 rounded-2xl rounded-tl-none flex-1">
                            <p className="text-lg font-medium italic">"Explain Quantum Mechanics in simple terms."</p>
                        </div>
                    </div>

                    <div
                        className="flex gap-4 items-start flex-row-reverse animate-slide-up delay-500"
                    >
                        <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shrink-0">
                            <Zap className="text-white fill-white" size={16} />
                        </div>
                        <div className="glass-maroon p-8 rounded-3xl rounded-tr-none flex-1 shadow-2xl shadow-primary/5 border-primary/20">
                            <p className="text-xl leading-relaxed text-white">
                                {explainData.explanation}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="pt-12 flex justify-center animate-fade-in delay-700">
                    <button className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 rounded-full text-sm transition-all border border-white/10">
                        <MessageCircle size={18} /> Ask Follow-up
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ExplainLike15;
