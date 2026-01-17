import React from 'react';
import { ChevronLeft, FileText, Download, Share2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import summaryData from '../../data/summary.json';

const ExamSummary = () => {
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
                className="glass rounded-[2rem] overflow-hidden animate-scale-in"
            >
                <div className="bg-primary/20 p-8 md:p-12 border-b border-white/5 space-y-4">
                    <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-4">
                        <FileText size={32} />
                    </div>
                    <h1 className="text-4xl font-bold">Exam Summary</h1>
                    <p className="text-gray-400">Quantum_Mechanics_Final.pdf</p>
                    <div className="flex gap-4 pt-4">
                        <button className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-lg text-sm hover:bg-white/10 transition-all font-medium">
                            <Download size={16} /> Download PDF
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-lg text-sm hover:bg-white/10 transition-all font-medium">
                            <Share2 size={16} /> Share
                        </button>
                    </div>
                </div>

                <div className="p-8 md:p-12">
                    <div className="prose prose-invert max-w-none">
                        <p className="text-xl leading-relaxed text-gray-300">
                            {summaryData.summary}
                        </p>
                    </div>

                    <div className="mt-12 p-6 bg-primary/5 rounded-2xl border border-primary/10">
                        <h3 className="font-bold text-primary mb-2">AI Insights</h3>
                        <p className="text-sm text-gray-400">
                            This summary highlights the most frequently appearing topics (35% probability of being in the final).
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ExamSummary;
