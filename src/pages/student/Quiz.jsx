import React, { useState } from 'react';
import { ChevronLeft, HelpCircle, CheckCircle2, XCircle, Trophy, RotateCcw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import quizData from '../../data/quiz.json';

const Quiz = () => {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedOption, setSelectedOption] = useState(null);
    const [isAnswered, setIsAnswered] = useState(false);
    const [score, setScore] = useState(0);
    const [showResults, setShowResults] = useState(false);
    const navigate = useNavigate();

    const handleOptionSelect = (option) => {
        if (isAnswered) return;
        setSelectedOption(option);
        setIsAnswered(true);

        if (option === quizData[currentQuestion].answer) {
            setScore(score + 1);
        }
    };

    const handleNext = () => {
        if (currentQuestion < quizData.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
            setSelectedOption(null);
            setIsAnswered(false);
        } else {
            setShowResults(true);
        }
    };

    const handleRestart = () => {
        setCurrentQuestion(0);
        setSelectedOption(null);
        setIsAnswered(false);
        setScore(0);
        setShowResults(false);
    };

    return (
        <div className="min-h-screen p-6 md:p-12 max-w-4xl mx-auto flex flex-col items-center animate-fade-in">
            <div className="w-full flex justify-between items-center mb-16">
                <button
                    onClick={() => navigate('/student')}
                    className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                >
                    <ChevronLeft size={20} /> Exit Quiz
                </button>
                <div className="flex items-center gap-3">
                    <HelpCircle className="text-primary" size={24} />
                    <span className="font-bold">Progress: {currentQuestion + 1}/{quizData.length}</span>
                </div>
            </div>

            {!showResults ? (
                <div
                    key={currentQuestion}
                    className="w-full animate-slide-up"
                >
                    <h2 className="text-3xl font-bold mb-12 text-center leading-tight">
                        {quizData[currentQuestion].question}
                    </h2>

                    <div className="grid gap-4 w-full">
                        {quizData[currentQuestion].options.map((option, idx) => {
                            const isCorrect = option === quizData[currentQuestion].answer;
                            const isSelected = option === selectedOption;

                            let style = "glass border-transparent hover:border-primary/50 text-left";
                            if (isAnswered) {
                                if (isCorrect) style = "bg-green-500/20 border-green-500 text-white";
                                else if (isSelected) style = "bg-primary/20 border-primary text-white";
                                else style = "opacity-50 text-gray-400";
                            }

                            return (
                                <button
                                    key={idx}
                                    onClick={() => handleOptionSelect(option)}
                                    disabled={isAnswered}
                                    className={`p-6 rounded-2xl flex items-center justify-between transition-all duration-300 border-2 ${style}`}
                                >
                                    <span className="text-lg font-medium">{option}</span>
                                    {isAnswered && isCorrect && <CheckCircle2 className="text-green-500" size={24} />}
                                    {isAnswered && isSelected && !isCorrect && <XCircle className="text-primary" size={24} />}
                                </button>
                            );
                        })}
                    </div>

                    <div className="mt-12 flex justify-center">
                        {isAnswered && (
                            <button
                                onClick={handleNext}
                                className="btn-primary px-12 py-4 text-xl animate-fade-in"
                            >
                                {currentQuestion === quizData.length - 1 ? 'Show Results' : 'Next Question'}
                            </button>
                        )}
                    </div>
                </div>
            ) : (
                <div
                    className="text-center py-20 bg-white/5 rounded-[3rem] p-12 border border-white/10 w-full animate-scale-in"
                >
                    <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-8">
                        <Trophy className="text-primary" size={48} />
                    </div>
                    <h2 className="text-5xl font-bold mb-4">Quiz Completed!</h2>
                    <p className="text-2xl text-gray-400 mb-12">
                        You scored <span className="text-white font-bold">{score}</span> out of <span className="text-white font-bold">{quizData.length}</span>
                    </p>

                    <div className="flex gap-6 justify-center">
                        <button
                            onClick={handleRestart}
                            className="flex items-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 rounded-2xl transition-all"
                        >
                            <RotateCcw size={20} /> Retake Quiz
                        </button>
                        <button
                            onClick={() => navigate('/student')}
                            className="btn-primary px-8 py-4"
                        >
                            Go to Dashboard
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Quiz;
