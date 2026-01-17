import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw, CreditCard } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import flashcardsData from '../../data/flashcards.json';

const Flashcards = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);
    const navigate = useNavigate();

    const handleNext = () => {
        setIsFlipped(false);
        setTimeout(() => {
            setCurrentIndex((prev) => (prev + 1) % flashcardsData.length);
        }, 150);
    };

    const handlePrev = () => {
        setIsFlipped(false);
        setTimeout(() => {
            setCurrentIndex((prev) => (prev - 1 + flashcardsData.length) % flashcardsData.length);
        }, 150);
    };

    return (
        <div className="min-h-screen p-6 md:p-12 flex flex-col items-center animate-fade-in">
            <div className="w-full max-w-4xl flex justify-between items-center mb-16">
                <button
                    onClick={() => navigate('/student')}
                    className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                >
                    <ChevronLeft size={20} /> Back to Dashboard
                </button>
                <div className="flex items-center gap-3">
                    <CreditCard className="text-primary" size={24} />
                    <span className="font-bold">Flash Revision</span>
                </div>
            </div>

            <div className="w-full max-w-xl [perspective:1000px] animate-scale-in">
                <div
                    onClick={() => setIsFlipped(!isFlipped)}
                    className={`relative h-[400px] w-full cursor-pointer transition-transform duration-500 [transform-style:preserve-3d] ${isFlipped ? '[transform:rotateY(180deg)]' : ''}`}
                >
                    {/* Front */}
                    <div
                        className="absolute inset-0 glass rounded-[2.5rem] p-12 flex flex-col items-center justify-center text-center [backface-visibility:hidden] border-primary/20"
                    >
                        <span className="text-primary text-sm font-bold uppercase tracking-widest mb-6">Question {currentIndex + 1}</span>
                        <h2 className="text-3xl font-bold leading-tight">
                            {flashcardsData[currentIndex].question}
                        </h2>
                        <p className="mt-12 text-gray-500 text-sm flex items-center gap-2">
                            <RotateCcw size={14} /> Click to flip
                        </p>
                    </div>

                    {/* Back */}
                    <div
                        className="absolute inset-0 bg-primary/20 backdrop-blur-xl rounded-[2.5rem] p-12 flex flex-col items-center justify-center text-center border-2 border-primary/50 [backface-visibility:hidden] [transform:rotateY(180deg)]"
                    >
                        <span className="text-primary-light text-sm font-bold uppercase tracking-widest mb-6">Answer</span>
                        <p className="text-2xl font-medium leading-relaxed">
                            {flashcardsData[currentIndex].answer}
                        </p>
                        <p className="mt-12 text-gray-300 text-sm">
                            Got it? Click to flip back
                        </p>
                    </div>
                </div>
            </div>

            <div className="mt-16 flex items-center gap-8 animate-slide-up delay-200">
                <button
                    onClick={handlePrev}
                    className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors"
                >
                    <ChevronLeft size={28} />
                </button>

                <div className="text-gray-400 font-medium">
                    <span className="text-white text-2xl font-bold">{currentIndex + 1}</span> / {flashcardsData.length}
                </div>

                <button
                    onClick={handleNext}
                    className="w-14 h-14 rounded-full bg-primary flex items-center justify-center hover:bg-primary-light transition-colors shadow-lg shadow-primary/20"
                >
                    <ChevronRight size={28} />
                </button>
            </div>

            <p className="mt-12 text-gray-600 text-sm animate-fade-in delay-500">
                Tip: Reviewing flashcards twice a day increases retention by 40%.
            </p>
        </div>
    );
};

export default Flashcards;
