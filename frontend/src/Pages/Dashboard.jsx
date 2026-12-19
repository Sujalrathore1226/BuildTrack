
import { useEffect, useState } from 'react';
import API from '../services/api';

import {
    FolderKanban, ClipboardList, Users, Package,
    Wallet, TrendingUp, ArrowUpRight, ArrowRight,
    HardHat, CalendarDays, Activity
} from 'lucide-react';

import {
    ResponsiveContainer, BarChart, Bar, XAxis, YAxis,
    Tooltip, CartesianGrid, PieChart, Pie, Cell, Legend
} from 'recharts';

const Dashboard = () => {
    const [stats, setStats] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const response = await API.get('/dashboard');
                setStats(response.data.stats || response.data.data || response.data);
            } catch (error) {
                console.log('Dashboard Error:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, []);

    const cards = [
        { title: 'Total Projects', value: stats.totalProjects || 0, icon: FolderKanban, color: 'bg-blue-50 text-blue-600', accent: 'bg-blue-500' },
        { title: 'Ongoing Projects', value: stats.ongoingProjects || 0, icon: TrendingUp, color: 'bg-emerald-50 text-emerald-600', accent: 'bg-emerald-500' },
        { title: 'Total Tasks', value: stats.totalTasks || 0, icon: ClipboardList, color: 'bg-violet-50 text-violet-600', accent: 'bg-violet-500' },
        { title: 'Total Workers', value: stats.totalWorkers || 0, icon: Users, color: 'bg-orange-50 text-orange-600', accent: 'bg-orange-500' },
        { title: 'Materials', value: stats.totalMaterials || 0, icon: Package, color: 'bg-pink-50 text-pink-600', accent: 'bg-pink-500' },
        { title: 'Total Expenses', value: `₹${(stats.totalExpenses || 0).toLocaleString('en-IN')}`, icon: Wallet, color: 'bg-amber-50 text-amber-600', accent: 'bg-amber-500' }
    ];

    const taskData = [
        { name: 'Pending', value: stats.pendingTasks || 0 },
        { name: 'Completed', value: stats.completedTasks || 0 }
    ];

    const projectData = [
        { name: 'Ongoing', value: stats.ongoingProjects || 0 },
        { name: 'Completed', value: stats.completedProjects || 0 }
    ];

    const COLORS = ['#6366f1', '#10b981'];

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center text-slate-500">
                Loading BuildTrack Dashboard...
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#f5f7fb] p-4 md:p-7 lg:p-9 space-y-8">

            {/* Welcome Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <p className="text-blue-600 font-semibold text-sm mb-2">
                        CONSTRUCTION MANAGEMENT
                    </p>
                    <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
                        Dashboard Overview
                    </h1>
                    <p className="text-slate-500 mt-2">
                        Monitor your projects and construction operations.
                    </p>
                </div>

                <div className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-3 rounded-xl shadow-sm text-slate-600 text-sm">
                    <CalendarDays size={18} className="text-blue-600" />
                    {new Date().toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                    })}
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {cards.map((card) => {
                    const Icon = card.icon;

                    return (
                        <div
                            key={card.title}
                            className="group relative overflow-hidden bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                        >
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="text-sm font-medium text-slate-500">
                                        {card.title}
                                    </p>
                                    <h2 className="text-3xl font-bold text-slate-900 mt-3 tracking-tight">
                                        {card.value}
                                    </h2>
                                </div>

                                <div className={`p-3.5 rounded-xl ${card.color}`}>
                                    <Icon size={24} />
                                </div>
                            </div>

                            <div className="flex items-center gap-2 mt-5 text-xs text-slate-400">
                                <span className={`w-2 h-2 rounded-full ${card.accent}`} />
                                Current database records
                            </div>

                            <div className={`absolute bottom-0 left-0 h-1 w-full ${card.accent} opacity-70`} />
                        </div>
                    );
                })}
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">

                <div className="xl:col-span-3 bg-white p-6 md:p-7 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between mb-7">
                        <div>
                            <h2 className="text-lg font-bold text-slate-900">
                                Project Overview
                            </h2>
                            <p className="text-sm text-slate-400 mt-1">
                                Current project status
                            </p>
                        </div>
                        <div className="bg-blue-50 text-blue-600 p-2.5 rounded-xl">
                            <FolderKanban size={21} />
                        </div>
                    </div>

                    <ResponsiveContainer width="100%" height={290}>
                        <BarChart data={projectData} barSize={55}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e9edf5" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                            <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                            <Tooltip cursor={{ fill: '#f1f5f9' }} />
                            <Bar dataKey="value" fill="#6366f1" radius={[8, 8, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="xl:col-span-2 bg-white p-6 md:p-7 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h2 className="text-lg font-bold text-slate-900">
                                Task Status
                            </h2>
                            <p className="text-sm text-slate-400 mt-1">
                                Task completion summary
                            </p>
                        </div>
                        <div className="bg-emerald-50 text-emerald-600 p-2.5 rounded-xl">
                            <ClipboardList size={21} />
                        </div>
                    </div>

                    <ResponsiveContainer width="100%" height={290}>
                        <PieChart>
                            <Pie
                                data={taskData}
                                dataKey="value"
                                nameKey="name"
                                cx="50%"
                                cy="45%"
                                innerRadius={65}
                                outerRadius={100}
                                paddingAngle={5}
                                stroke="none"
                            >
                                {taskData.map((entry, index) => (
                                    <Cell key={entry.name} fill={COLORS[index]} />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend verticalAlign="bottom" />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Bottom Insights */}
            <div className="relative overflow-hidden bg-gradient-to-r from-slate-950 via-blue-950 to-indigo-950 p-7 md:p-9 rounded-2xl text-white shadow-xl">
                <div className="absolute -right-10 -top-20 w-64 h-64 rounded-full bg-blue-500/10 blur-3xl" />

                <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <div className="flex items-center gap-2 text-blue-300 text-sm font-semibold mb-3">
                            <Activity size={18} />
                            BUILTRACK INSIGHTS
                        </div>

                        <h2 className="text-2xl font-bold">
                            Your Operations at a Glance
                        </h2>

                        <p className="text-slate-300 mt-3 max-w-xl leading-relaxed">
                            You currently have {stats.ongoingProjects || 0} ongoing projects
                            and {stats.pendingTasks || 0} pending tasks.
                            Keep your construction operations on track!
                        </p>
                    </div>

                    <div className="flex items-center gap-3 bg-white/10 border border-white/10 rounded-xl px-5 py-4">
                        <div className="bg-blue-500/20 p-3 rounded-lg">
                            <HardHat size={25} className="text-blue-300" />
                        </div>
                        <div>
                            <p className="text-xs text-slate-300">Platform</p>
                            <p className="font-bold">BuildTrack</p>
                        </div>
                        <ArrowUpRight size={20} className="text-blue-300 ml-2" />
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Dashboard;
