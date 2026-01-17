import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    FileText, Upload, Clock, LogOut,
    MessageSquare, FileSearch, HelpCircle,
    CreditCard, LayoutPanelLeft, Trash2, User
} from 'lucide-react';

const StudentDashboard = () => {
    const [history, setHistory] = useState([]);
    const [isUploading, setIsUploading] = useState(false);
    const fileInputRef = React.useRef(null);
    const [user, setUser] = useState(null);
    const [showProfile, setShowProfile] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const savedHistory = JSON.parse(localStorage.getItem('student_history')) || [];
        setHistory(savedHistory);
        const session = JSON.parse(localStorage.getItem('rockflow_session'));
        setUser(session);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('rockflow_session');
        navigate('/login');
    };

    const deleteHistoryItem = (e, id) => {
        e.stopPropagation(); // Prevent opening the item
        const updatedHistory = history.filter(item => item.id !== id);
        setHistory(updatedHistory);
        localStorage.setItem('student_history', JSON.stringify(updatedHistory));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            simulateUpload(file.name);
        }
    };

    const simulateUpload = (fileName = "Quantum_Mechanics_Final.pdf") => {
        setIsUploading(true);
        setTimeout(() => {
            const newEntry = {
                id: Date.now(),
                name: fileName,
                date: new Date().toLocaleDateString(),
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            const updatedHistory = [newEntry, ...history];
            setHistory(updatedHistory);
            localStorage.setItem('student_history', JSON.stringify(updatedHistory));
            setIsUploading(false);
        }, 2000);
    };

    const features = [
        { title: "Exam Summary", icon: <FileSearch />, path: "/student/summary", desc: "Short & sharp summaries." },
        { title: "Explain Like I'm 15", icon: <MessageSquare />, path: "/student/explain", desc: "Simplifying complex ideas." },
        { title: "Structured Notes", icon: <LayoutPanelLeft />, path: "/student/notes", desc: "Organized lecture points." },
        { title: "Flashcards", icon: <CreditCard />, path: "/student/flashcards", desc: "Quick revision deck." },
        { title: "Quiz", icon: <HelpCircle />, path: "/student/quiz", desc: "Test your knowledge." },
    ];

    return (
        <div className="flex h-screen bg-[#0a0a0a]">
            {/* Sidebar */}
            <aside className="w-72 bg-white/5 border-r border-white/10 flex flex-col p-6 animate-fade-in">
                <div className="flex items-center gap-2 mb-10 px-2">
                    <img src="/icon.png" alt="RockFlow" className="w-8 h-8 rounded-lg" />
                    <span className="text-2xl font-bold italic tracking-tighter">RockFlow</span>
                </div>

                <nav className="flex-1 space-y-2">
                    <Link to="/student" className="flex items-center gap-3 px-4 py-3 bg-primary/10 text-primary rounded-xl font-medium">
                        <LayoutPanelLeft size={20} /> Dashboard
                    </Link>
                    <div className="pt-10 mb-4 px-4 text-xs font-bold text-gray-500 uppercase tracking-widest">History</div>
                    <div className="space-y-4 overflow-y-auto max-h-[400px] px-2">
                        {history.length > 0 ? history.map((item, idx) => (
                            <div
                                key={item.id}
                                onClick={() => navigate('/student/summary')}
                                className={`group cursor-pointer p-2 rounded-lg hover:bg-white/5 transition-all relative pr-10 animate-slide-up delay-${(idx + 1) * 100}`}
                            >
                                <div className="flex items-center gap-3 mb-1">
                                    <FileText className="text-gray-500 group-hover:text-primary transition-colors" size={18} />
                                    <span className="text-sm font-medium truncate group-hover:text-white transition-colors">{item.name}</span>
                                </div>
                                <p className="text-[10px] text-gray-600 pl-7">{item.date} • {item.time}</p>

                                <button
                                    onClick={(e) => deleteHistoryItem(e, item.id)}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-600 hover:text-primary opacity-0 group-hover:opacity-100 transition-all p-1"
                                >
                                    <Trash2 size={14} />
                                </button>
                            </div>
                        )) : (
                            <p className="text-sm text-gray-600 px-4">No recent uploads</p>
                        )}
                    </div>
                </nav>

                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl transition-all"
                >
                    <LogOut size={20} /> Logout
                </button>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-10 overflow-y-auto">
                <header className="flex justify-between items-center mb-12 relative animate-fade-in">
                    <div>
                        <h1 className="text-3xl font-bold">Student Hub</h1>
                        <p className="text-gray-400 mt-1">Ready to ace your exams?</p>
                    </div>
                    <div className="flex items-center gap-4 cursor-pointer group" onClick={() => setShowProfile(!showProfile)}>
                        <div className="text-right">
                            <p className="font-bold group-hover:text-primary transition-colors">{user?.fullName || 'Student'}</p>
                            <p className="text-xs text-primary font-medium">Standard Learner</p>
                        </div>
                        <div className="w-12 h-12 bg-gradient-to-br from-primary to-maroon-dark rounded-full border-2 border-white/10 flex items-center justify-center group-hover:border-primary transition-all overflow-hidden">
                            {user?.fullName ? user.fullName.charAt(0) : <User size={24} />}
                        </div>

                        {/* Profile Dropdown Simulation */}
                        {showProfile && (
                            <div
                                className="absolute right-0 top-full mt-2 w-64 glass p-6 rounded-2xl z-50 border-primary/20 shadow-2xl animate-scale-in"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <div className="text-center mb-6">
                                    <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-primary/30">
                                        <User size={40} className="text-primary" />
                                    </div>
                                    <h4 className="font-bold text-lg">{user?.fullName || 'User'}</h4>
                                    <p className="text-xs text-gray-400">{user?.email || 'user@example.com'}</p>
                                </div>
                                <div className="space-y-3">
                                    <div className="flex justify-between text-sm py-2 border-b border-white/5">
                                        <span className="text-gray-500">Role</span>
                                        <span className="font-medium">Student</span>
                                    </div>
                                    <div className="flex justify-between text-sm py-2 border-b border-white/5">
                                        <span className="text-gray-500">Credits</span>
                                        <span className="font-medium text-green-400">1,250</span>
                                    </div>
                                </div>
                                <button onClick={handleLogout} className="w-full mt-6 py-2 bg-primary/10 hover:bg-primary text-primary hover:text-white rounded-lg transition-all text-sm font-bold flex items-center justify-center gap-2">
                                    <LogOut size={16} /> Logout
                                </button>
                            </div>
                        )}
                    </div>
                </header>

                {/* Upload Section */}
                <section className="mb-12 animate-slide-up">
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        accept=".pdf"
                        className="hidden"
                    />
                    <div
                        onClick={() => fileInputRef.current.click()}
                        className={`border-2 border-dashed border-white/10 rounded-3xl p-12 text-center cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-all relative overflow-hidden group ${isUploading ? 'pointer-events-none' : ''}`}
                    >
                        {isUploading && (
                            <div
                                className="absolute bottom-0 left-0 h-1 bg-primary animate-progress"
                            />
                        )}
                        <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                            <Upload className={`${isUploading ? 'animate-bounce text-primary' : 'text-gray-400'}`} size={32} />
                        </div>
                        <h2 className="text-xl font-bold mb-2">{isUploading ? 'Processing Document...' : 'Upload PDF Study Material'}</h2>
                        <p className="text-gray-500">Drag and drop or click to simulate upload</p>
                    </div>
                </section>

                {/* Action Grid */}
                <h3 className="text-xl font-bold mb-6 animate-fade-in delay-200">AI Study Tools</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, i) => (
                        <Link key={i} to={feature.path}>
                            <div
                                className={`glass p-6 rounded-2xl hover:border-primary/30 transition-all cursor-pointer group hover-scale animate-slide-up delay-${(i + 1) * 100 + 200}`}
                            >
                                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors text-primary">
                                    {React.cloneElement(feature.icon, { size: 24 })}
                                </div>
                                <h4 className="text-lg font-bold mb-2">{feature.title}</h4>
                                <p className="text-sm text-gray-500">{feature.desc}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </main>
        </div>
    );
};

export default StudentDashboard;
