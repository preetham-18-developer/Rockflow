import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Target, BarChart3, GraduationCap, Briefcase, Play, X, CheckCircle } from 'lucide-react';

const LandingPage = () => {
    const [showDemo, setShowDemo] = useState(false);
    const [showPreview, setShowPreview] = useState(false);

    return (
        <div className="relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-full -z-10 animate-fade-in">
                <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px]" />
            </div>

            {/* Navbar */}
            <nav className="container mx-auto px-6 py-6 flex justify-between items-center relative z-10 animate-fade-in">
                <div className="flex items-center gap-2">
                    <img src="/logo.png" alt="RockFlow AI Logo" className="h-10 w-auto" />
                </div>
                <div className="flex gap-4">
                    <Link to="/login" className="px-6 py-2 rounded-lg font-medium hover:text-primary transition-colors">Login</Link>
                    <Link to="/signup" className="btn-primary">Get Started</Link>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="container mx-auto px-6 pt-20 pb-32 text-center relative z-10">
                <div className="animate-slide-up">
                    <h1 className="text-6xl md:text-8xl font-bold mb-8 tracking-tighter leading-tight">
                        Learn Smarter. <br />
                        <span className="text-primary italic">Analyze Faster.</span>
                    </h1>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-12">
                        The ultimate AI-powered companion for students and working professionals.
                        Summarize documents, generate flashcards, and visualize data with a click.
                    </p>
                    <div className="flex flex-col md:flex-row gap-6 justify-center">
                        <Link to="/signup" className="btn-primary text-lg px-8 py-4 flex items-center gap-2 group">
                            Start Free Trial <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <button
                            onClick={() => setShowDemo(true)}
                            className="btn-outline text-lg px-8 py-4 flex items-center justify-center gap-2"
                        >
                            <Play size={20} fill="currentColor" /> Watch Demo
                        </button>
                    </div>
                </div>

                {/* Feature Cards Mockup */}
                <div className="mt-32 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                        { icon: <Target className="text-primary" />, title: "Exam Prep", desc: "AI-generated summaries and quizzes for students." },
                        { icon: <BarChart3 className="text-primary" />, title: "Data Insights", desc: "Interactive charts and tables from your CSV files." },
                        { icon: <img src="/icon.png" alt="Flow" className="w-6 h-6 object-contain" />, title: "Speed Reader", desc: "Explain complex topics like I'm 15." },
                        { icon: <Briefcase className="text-primary" />, title: "Professional", desc: "Insightful analytics for your business data." }
                    ].map((feature, i) => (
                        <div
                            key={i}
                            className={`glass p-8 rounded-2xl text-left hover-scale border-primary/5 hover:border-primary/20 transition-all animate-slide-up delay-${(i + 1) * 100}`}
                        >
                            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                            <p className="text-gray-400">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Role Section */}
            <section className="bg-white/5 py-32">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-12 items-center">
                        <div className="flex-1">
                            <h2 className="text-4xl font-bold mb-6">One App. Two Worlds.</h2>
                            <p className="text-lg text-gray-400 mb-8">
                                Whether you're a student cramming for finals or a pro analyzing quarterly results,
                                RockFlow AI tailors its interface and tools to your specific needs.
                            </p>
                            <div className="space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                                        <GraduationCap className="text-primary" size={20} />
                                    </div>
                                    <span>Student Module: Summaries, Flashcards, Quizzes</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                                        <Briefcase className="text-primary" size={20} />
                                    </div>
                                    <span>Pro Module: CSV Analytics, Data Visualization, History</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex-1 glass p-2 rounded-3xl animate-scale-in">
                            <div className="h-80 bg-gradient-to-br from-primary to-maroon-dark rounded-2xl flex items-center justify-center">
                                <img src="/logo.png" alt="RockFlow AI" className="h-32 w-auto brightness-200" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Demo Modal */}
            {showDemo && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-6 animate-fade-in"
                    onClick={() => setShowDemo(false)}
                >
                    <div
                        className="glass max-w-4xl w-full rounded-[2.5rem] overflow-hidden border border-primary/30 shadow-2xl shadow-primary/10 flex flex-col md:flex-row animate-scale-in"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex-1 p-10 md:p-14 bg-gradient-to-br from-primary/10 to-transparent">
                            <div className="flex items-center gap-2 mb-8">
                                <img src="/icon.png" alt="Icon" className="w-8 h-8 rounded-lg" />
                                <span className="font-bold tracking-tighter text-xl">RockFlow AI Demo</span>
                            </div>
                            <h3 className="text-4xl font-bold mb-6">Experience the future of intelligence.</h3>
                            <div className="space-y-6">
                                {[
                                    "Automated PDF Summarization",
                                    "Interactive AI Flashcards",
                                    "Advanced Data Visualization",
                                    "Professional CSV Analytics"
                                ].map((item, idx) => (
                                    <div key={idx} className="flex items-center gap-3">
                                        <CheckCircle className="text-primary" size={20} />
                                        <span className="text-gray-300 font-medium">{item}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-12 flex flex-col sm:flex-row gap-4">
                                <Link to="/signup" className="btn-primary py-4 px-8 text-center" onClick={() => setShowDemo(false)}>Join Now</Link>
                                <button
                                    onClick={() => setShowDemo(false)}
                                    className="btn-outline py-4 px-8"
                                >
                                    Close Preview
                                </button>
                            </div>
                        </div>
                        <div className="flex-1 bg-surface/50 p-10 flex items-center justify-center relative group">
                            <div
                                onClick={() => setShowPreview(!showPreview)}
                                className="w-full aspect-video bg-gradient-to-br from-[#1a1a1a] to-black rounded-3xl flex flex-col border border-white/10 shadow-xl overflow-hidden relative cursor-pointer group"
                            >
                                {!showPreview ? (
                                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all flex flex-col items-center justify-center z-10">
                                        <div className="w-20 h-20 bg-primary/20 backdrop-blur-md rounded-full flex items-center justify-center border border-primary/30 group-hover:scale-110 group-hover:bg-primary transition-all">
                                            <Play className="text-white fill-white ml-1" size={32} />
                                        </div>
                                        <p className="mt-4 font-bold text-white group-hover:text-primary transition-colors">Click to Load Preview</p>
                                    </div>
                                ) : (
                                    <div
                                        className="h-full w-full p-4 flex gap-3 animate-fade-in"
                                    >
                                        <div className="w-1/4 h-full bg-white/5 rounded-xl border border-white/5 p-2 space-y-2">
                                            <div className="h-4 w-12 bg-primary/20 rounded-full mb-4" />
                                            <div className="h-2 w-full bg-white/10 rounded-full" />
                                            <div className="h-2 w-3/4 bg-white/10 rounded-full" />
                                            <div className="h-2 w-1/2 bg-white/10 rounded-full" />
                                        </div>
                                        <div className="flex-1 space-y-4">
                                            <div className="flex justify-between">
                                                <div className="h-6 w-32 bg-white/10 rounded-lg" />
                                                <div className="h-6 w-6 bg-primary/20 rounded-full" />
                                            </div>
                                            <div className="grid grid-cols-2 gap-3">
                                                <div className="h-24 glass rounded-2xl p-3">
                                                    <div className="h-2 w-12 bg-primary/30 rounded-full mb-2" />
                                                    <div className="h-8 w-16 bg-white/5 rounded-lg" />
                                                </div>
                                                <div className="h-24 glass rounded-2xl p-3">
                                                    <div className="h-2 w-12 bg-green-500/20 rounded-full mb-2" />
                                                    <div className="h-8 w-16 bg-white/5 rounded-lg" />
                                                </div>
                                            </div>
                                            <div className="h-32 glass rounded-2xl p-4 flex flex-col justify-end">
                                                <div className="flex items-end gap-1 h-full">
                                                    <div className="w-full bg-primary/40 rounded-t-sm h-[40%]" />
                                                    <div className="w-full bg-primary/60 rounded-t-sm h-[70%]" />
                                                    <div className="w-full bg-primary/80 rounded-t-sm h-[50%]" />
                                                    <div className="w-full bg-primary rounded-t-sm h-[90%]" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                                <div className="absolute top-0 left-0 w-full h-1 bg-white/5" />
                            </div>
                            <button
                                onClick={() => setShowDemo(false)}
                                className="absolute top-6 right-6 p-2 bg-white/5 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-colors"
                            >
                                <X size={20} />
                            </button>
                            {showPreview && (
                                <p
                                    className="absolute bottom-4 text-[10px] text-gray-500 animate-fade-in"
                                >
                                    Interactive Environment Loaded Successfully
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Footer */}
            <footer className="container mx-auto px-6 py-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8 animate-fade-in">
                <div className="flex items-center gap-2">
                    <img src="/logo.png" alt="RockFlow AI" className="h-8 w-auto grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer" />
                </div>
                <div className="flex gap-8 text-gray-400">
                    <a href="#" className="hover:text-white">Privacy</a>
                    <a href="#" className="hover:text-white">Terms</a>
                    <a href="#" className="hover:text-white">Contact</a>
                </div>
                <p className="text-gray-500">© 2026 RockFlow AI. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default LandingPage;
