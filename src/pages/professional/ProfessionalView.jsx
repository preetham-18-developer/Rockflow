import React, { useState } from 'react';
import {
    ChevronLeft, Download, Filter,
    BarChart3, LineChart as LineChartIcon,
    PieChart as PieChartIcon, Table as TableIcon,
    Search
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
    LineChart, Line, BarChart, Bar,
    PieChart, Pie, Cell, XAxis, YAxis,
    CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import sampleCSV from '../../data/sampleCSV.json';

const ProfessionalView = () => {
    const [activeTab, setActiveTab] = useState('table');
    const navigate = useNavigate();

    const COLORS = ['#800000', '#a52a2a', '#4a0000', '#D32F2F', '#FF5252'];

    return (
        <div className="min-h-screen p-6 md:p-12 animate-fade-in">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
                    <div className="animate-slide-up">
                        <button
                            onClick={() => navigate('/professional')}
                            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-4"
                        >
                            <ChevronLeft size={20} /> Back to Dashboard
                        </button>
                        <h1 className="text-4xl font-bold">Q4_Revenue_Report.csv</h1>
                        <p className="text-gray-400">Processed 7 rows of tabular data</p>
                    </div>

                    <div className="flex gap-3 animate-fade-in delay-200">
                        <button className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-lg text-sm border border-white/10 hover:bg-white/10 transition-all">
                            <Filter size={18} /> Filter Data
                        </button>
                        <button className="flex items-center gap-2 px-4 py-2 bg-primary/20 text-primary rounded-lg text-sm border border-primary/20 hover:bg-primary/30 transition-all font-bold">
                            <Download size={18} /> Export Analysis
                        </button>
                    </div>
                </div>

                {/* Tab Switcher */}
                <div className="flex gap-2 p-1 bg-white/5 rounded-2xl w-fit mb-8 border border-white/5 animate-fade-in delay-300">
                    {[
                        { id: 'table', label: 'Data Table', icon: <TableIcon size={18} /> },
                        { id: 'visuals', label: 'Visual Analytics', icon: <BarChart3 size={18} /> }
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === tab.id ? 'bg-primary text-white shadow-lg' : 'text-gray-500 hover:text-white'}`}
                        >
                            {tab.icon} {tab.label}
                        </button>
                    ))}
                </div>

                {activeTab === 'table' ? (
                    <div
                        className="glass rounded-3xl overflow-hidden animate-scale-in"
                    >
                        <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
                            <h3 className="font-bold">Raw Dataset</h3>
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
                                <input type="text" placeholder="Search..." className="bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-1.5 focus:outline-none focus:border-primary text-sm w-48" />
                            </div>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="border-b border-white/5 bg-white/[0.01]">
                                        <th className="p-6 font-bold text-gray-400 uppercase text-xs tracking-wider">Month</th>
                                        <th className="p-6 font-bold text-gray-400 uppercase text-xs tracking-wider">Revenue ($)</th>
                                        <th className="p-6 font-bold text-gray-400 uppercase text-xs tracking-wider">Expenses ($)</th>
                                        <th className="p-6 font-bold text-gray-400 uppercase text-xs tracking-wider">Active Users</th>
                                        <th className="p-6 font-bold text-gray-400 uppercase text-xs tracking-wider">Growth</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                    {sampleCSV.map((row) => (
                                        <tr key={row.id} className="hover:bg-white/[0.02] transition-colors">
                                            <td className="p-6 font-bold">{row.month}</td>
                                            <td className="p-6 text-green-400 font-medium">${row.revenue.toLocaleString()}</td>
                                            <td className="p-6 text-primary-light font-medium">${row.expenses.toLocaleString()}</td>
                                            <td className="p-6">{row.users.toLocaleString()}</td>
                                            <td className="p-6">
                                                <span className="px-2 py-1 bg-green-500/10 text-green-500 rounded text-xs font-bold">+12%</span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Line Chart */}
                        <div
                            className="glass p-8 rounded-3xl animate-scale-in"
                        >
                            <div className="flex items-center gap-2 mb-8">
                                <LineChartIcon className="text-primary" size={20} />
                                <h3 className="font-bold">Revenue Trend</h3>
                            </div>
                            <div className="h-80 w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={sampleCSV}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#222" />
                                        <XAxis dataKey="month" stroke="#666" fontSize={12} />
                                        <YAxis stroke="#666" fontSize={12} />
                                        <Tooltip
                                            contentStyle={{ backgroundColor: '#121212', border: '1px solid #333', borderRadius: '12px' }}
                                            itemStyle={{ color: '#fff' }}
                                        />
                                        <Line type="monotone" dataKey="revenue" stroke="#800000" strokeWidth={3} dot={{ r: 6, fill: '#800000' }} />
                                        <Line type="monotone" dataKey="expenses" stroke="#a52a2a" strokeWidth={2} strokeDasharray="5 5" />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Bar Chart */}
                        <div
                            className="glass p-8 rounded-3xl animate-scale-in delay-100"
                        >
                            <div className="flex items-center gap-2 mb-8">
                                <BarChart3 className="text-primary" size={20} />
                                <h3 className="font-bold">Monthly Expenses</h3>
                            </div>
                            <div className="h-80 w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={sampleCSV}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#222" />
                                        <XAxis dataKey="month" stroke="#666" fontSize={12} />
                                        <YAxis stroke="#666" fontSize={12} />
                                        <Tooltip
                                            contentStyle={{ backgroundColor: '#121212', border: '1px solid #333', borderRadius: '12px' }}
                                        />
                                        <Bar dataKey="expenses" fill="#800000" radius={[4, 4, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Pie Chart */}
                        <div
                            className="glass p-8 rounded-3xl lg:col-span-2 animate-scale-in delay-200"
                        >
                            <div className="flex items-center gap-2 mb-8">
                                <PieChartIcon className="text-primary" size={20} />
                                <h3 className="font-bold">User Distribution</h3>
                            </div>
                            <div className="h-80 w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={sampleCSV}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={80}
                                            outerRadius={120}
                                            paddingAngle={5}
                                            dataKey="users"
                                            nameKey="month"
                                        >
                                            {sampleCSV.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip
                                            contentStyle={{ backgroundColor: '#121212', border: '1px solid #333', borderRadius: '12px' }}
                                        />
                                        <Legend verticalAlign="bottom" height={36} />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProfessionalView;
