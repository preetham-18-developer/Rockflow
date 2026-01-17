import React from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Briefcase, ChevronRight } from 'lucide-react';

const RoleSelection = () => {
    const navigate = useNavigate();

    const handleSelectRole = (role) => {
        const session = JSON.parse(localStorage.getItem('rockflow_session'));
        localStorage.setItem('rockflow_session', JSON.stringify({ ...session, role }));
        navigate(role === 'student' ? '/student' : '/professional');
    };

    return (
        <div className="min-h-screen flex items-center justify-center relative px-6 bg-[#050505] flex-col">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[150px] -z-10 animate-fade-in" />

            <div className="mb-12 animate-fade-in">
                <img src="/logo.png" alt="RockFlow AI" className="h-12 w-auto" />
            </div>

            <div className="max-w-4xl w-full">
                <div className="text-center mb-16 animate-slide-up">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">
                        Tell us about yourself
                    </h1>
                    <p className="text-gray-400 text-lg">Choose your workspace to get personalized AI experience.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <button
                        onClick={() => handleSelectRole('student')}
                        className="glass p-10 rounded-[2.5rem] text-left group border-primary/10 hover:border-primary/50 transition-all duration-300 relative overflow-hidden hover-scale animate-slide-up delay-100"
                    >
                        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                            <GraduationCap size={120} />
                        </div>
                        <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-primary/20 transition-transform group-active:scale-95">
                            <GraduationCap className="text-white" size={32} />
                        </div>
                        <h2 className="text-3xl font-bold mb-4">I'm a Student</h2>
                        <p className="text-gray-400 mb-8 max-w-[240px]">Access exam summaries, flashcards, and interactive study tools.</p>
                        <div className="flex items-center gap-2 text-primary font-bold group-hover:gap-4 transition-all">
                            Launch Dashboard <ChevronRight size={20} />
                        </div>
                    </button>

                    <button
                        onClick={() => handleSelectRole('professional')}
                        className="glass p-10 rounded-[2.5rem] text-left group border-primary/10 hover:border-primary/50 transition-all duration-300 relative overflow-hidden hover-scale animate-slide-up delay-200"
                    >
                        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Briefcase size={120} />
                        </div>
                        <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-primary/20 transition-transform group-active:scale-95">
                            <Briefcase className="text-white" size={32} />
                        </div>
                        <h2 className="text-3xl font-bold mb-4">I'm a Professional</h2>
                        <p className="text-gray-400 mb-8 max-w-[240px]">Unlock CSV analytics, visual trends, and business data insights.</p>
                        <div className="flex items-center gap-2 text-primary font-bold group-hover:gap-4 transition-all">
                            Launch Dashboard <ChevronRight size={20} />
                        </div>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RoleSelection;
