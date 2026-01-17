import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    BarChart3, Upload, Clock, LogOut,
    Table, LineChart as LineChartIcon, PieChart as PieChartIcon,
    Briefcase, FileSpreadsheet, Trash2, User
} from 'lucide-react';

const ProfessionalDashboard = () => {
    const [history, setHistory] = useState([]);
    const [isUploading, setIsUploading] = useState(false);
    const fileInputRef = React.useRef(null);
    const [user, setUser] = useState(null);
    const [showProfile, setShowProfile] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const savedHistory = JSON.parse(localStorage.getItem('professional_history')) || [];
        setHistory(savedHistory);
        const session = JSON.parse(localStorage.getItem('rockflow_session'));
        setUser(session);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('rockflow_session');
        navigate('/login');
    };

    const deleteHistoryItem = (e, id) => {
        e.stopPropagation();
        const updatedHistory = history.filter(item => item.id !== id);
        setHistory(updatedHistory);
        localStorage.setItem('professional_history', JSON.stringify(updatedHistory));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            simulateUpload(file.name);
        }
    };

    const simulateUpload = (fileName = "Q4_Revenue_Report.csv") => {
        setIsUploading(true);
        setTimeout(() => {
            const newEntry = {
                id: Date.now(),
                name: fileName,
                date: new Date().toLocaleDateString(),
                size: "1.2 MB"
            };
            const updatedHistory = [newEntry, ...history];
            setHistory(updatedHistory);
            localStorage.setItem('professional_history', JSON.stringify(updatedHistory));
            setIsUploading(false);
            navigate('/professional/view');
        }, 2000);
    };

    return (
        <div className="flex h-screen bg-[#050505]">
            {/* Sidebar */}
            <aside className="w-72 bg-[#0a0a0a] border-r border-white/5 flex flex-col p-6 animate-fade-in">
                <div className="flex items-center gap-2 mb-10 px-2">
                    <img src="/icon.png" alt="RockFlow" className="w-8 h-8 rounded-lg" />
                    <span className="text-2xl font-bold italic tracking-tighter">RockFlow</span>
                </div>

                <nav className="flex-1 space-y-1">
                    <Link to="/professional" className="flex items-center gap-3 px-4 py-3 bg-primary/10 text-primary rounded-xl font-medium">
                        <BarChart3 size={20} /> Analytics Desk
                    </Link>
                    <div className="pt-10 mb-4 px-4 text-xs font-bold text-gray-500 uppercase tracking-widest">Recent Datasets</div>
                    <div className="space-y-4 overflow-y-auto max-h-[400px] px-2">
                        {history.length > 0 ? history.map((item, idx) => (
                            <div
                                key={item.id}
                                onClick={() => navigate('/professional/view')}
                                className={`group cursor-pointer p-3 rounded-xl hover:bg-white/5 transition-all relative pr-10 animate-slide-up delay-${(idx + 1) * 100}`}
                            >
                                <div className="flex items-center gap-3 mb-1">
                                    <FileSpreadsheet className="text-gray-500 group-hover:text-primary transition-colors" size={18} />
                                    <span className="text-sm font-medium truncate group-hover:text-white transition-colors">{item.name}</span>
                                </div>
                                <div className="flex justify-between text-[10px] text-gray-600 pl-7">
                                    <span>{item.date}</span>
                                    <span>{item.size}</span>
                                </div>
                                <button
                                    onClick={(e) => deleteHistoryItem(e, item.id)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-primary opacity-0 group-hover:opacity-100 transition-all p-1"
                                >
                                    <Trash2 size={14} />
                                </button>
                            </div>
                        )) : (
                            <p className="text-sm text-gray-600 px-4">No datasets found</p>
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
                        <h1 className="text-3xl font-bold">Professional Analytics</h1>
                        <p className="text-gray-400 mt-1">Transform raw data into actionable insights.</p>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="h-10 px-4 bg-white/5 rounded-full flex items-center gap-3 border border-white/10 hidden md:flex">
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                            <span className="text-sm font-medium">Live Server Active</span>
                        </div>
                        <div
                            className="flex items-center gap-4 cursor-pointer group"
                            onClick={() => setShowProfile(!showProfile)}
                        >
                            <div className="text-right hidden sm:block">
                                <p className="font-bold group-hover:text-primary transition-colors">{user?.fullName || 'Pro User'}</p>
                                <p className="text-xs text-primary font-medium">Premium Tier</p>
                            </div>
                            <div className="w-12 h-12 bg-white/5 rounded-full border border-white/10 flex items-center justify-center group-hover:border-primary transition-all overflow-hidden bg-gradient-to-br from-primary/20 to-surface">
                                {user?.fullName ? user.fullName.charAt(0) : <User size={20} className="text-gray-400" />}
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
                                            <span className="text-gray-500">Tier</span>
                                            <span className="font-medium text-primary">Enterprise</span>
                                        </div>
                                        <div className="flex justify-between text-sm py-2 border-b border-white/5">
                                            <span className="text-gray-500">Storage</span>
                                            <span className="font-medium">12% used</span>
                                        </div>
                                    </div>
                                    <button onClick={handleLogout} className="w-full mt-6 py-2 bg-primary/10 hover:bg-primary text-primary hover:text-white rounded-lg transition-all text-sm font-bold flex items-center justify-center gap-2">
                                        <LogOut size={16} /> Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </header>

                {/* Hero Section */}
                <section className="mb-12 animate-slide-up">
                    <div className="bg-gradient-to-br from-primary/20 via-primary/5 to-transparent rounded-[2.5rem] p-12 border border-primary/20 relative overflow-hidden">
                        <div className="relative z-10 max-w-lg">
                            <h2 className="text-4xl font-bold mb-4">Upload Quarterly CSV</h2>
                            <p className="text-gray-400 mb-8">RockFlow AI automatically parses your transactional data and generates detailed reports with visual trends.</p>
                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleFileChange}
                                accept=".csv"
                                className="hidden"
                            />
                            <button
                                onClick={() => fileInputRef.current.click()}
                                disabled={isUploading}
                                className="btn-primary px-8 py-4 flex items-center gap-3 group disabled:opacity-50 relative overflow-hidden"
                            >
                                {isUploading && (
                                    <div className="absolute bottom-0 left-0 h-1 bg-white/30 animate-progress" />
                                )}
                                {isUploading ? <Clock className="animate-spin" /> : <Upload className="group-hover:-translate-y-1 transition-transform" />}
                                {isUploading ? 'Processing Data...' : 'Import CSV Dataset'}
                            </button>
                        </div>
                        <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/4 opacity-10">
                            <BarChart3 size={400} />
                        </div>
                    </div>
                </section>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    {[
                        { label: "Total Rows Analyzed", value: "14,250", icon: <Table />, color: "text-blue-400" },
                        { label: "Data Quality Score", value: "98.4%", icon: <img src="/icon.png" alt="Icon" className="w-6 h-6 object-contain brightness-200" />, color: "text-primary" },
                        { label: "Previous Reports", value: history.length, icon: <Clock />, color: "text-purple-400" },
                    ].map((stat, i) => (
                        <div key={i} className={`glass p-8 rounded-3xl border-white/5 hover:border-primary/20 transition-all animate-slide-up delay-${(i + 1) * 100 + 100}`}>
                            <div className={`w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-6 ${stat.color}`}>
                                {stat.icon}
                            </div>
                            <p className="text-gray-500 text-sm mb-1">{stat.label}</p>
                            <h3 className="text-3xl font-bold">{stat.value}</h3>
                        </div>
                    ))}
                </div>

                {/* Available Views Preview */}
                <h3 className="text-xl font-bold mb-6 animate-fade-in delay-300">Visualization Engine</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="glass p-6 rounded-2xl border-white/5 animate-slide-up delay-400">
                        <div className="h-32 bg-white/5 rounded-xl mb-4 flex items-center justify-center">
                            <LineChartIcon size={48} className="text-gray-700" />
                        </div>
                        <h4 className="font-bold mb-1">Trend Lines</h4>
                        <p className="text-xs text-gray-500">Analyze time-series performance.</p>
                    </div>
                    <div className="glass p-6 rounded-2xl border-white/5 animate-slide-up delay-500">
                        <div className="h-32 bg-white/5 rounded-xl mb-4 flex items-center justify-center">
                            <PieChartIcon size={48} className="text-gray-700" />
                        </div>
                        <h4 className="font-bold mb-1">Distribution</h4>
                        <p className="text-xs text-gray-500">Breakdown of categorical data.</p>
                    </div>
                    <div className="glass p-6 rounded-2xl border-white/5 animate-slide-up delay-600">
                        <div className="h-32 bg-white/5 rounded-xl mb-4 flex items-center justify-center">
                            <BarChart3 size={48} className="text-gray-700" />
                        </div>
                        <h4 className="font-bold mb-1">Comparison</h4>
                        <p className="text-xs text-gray-500">Cross-reference metrics efficiently.</p>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default ProfessionalDashboard;
