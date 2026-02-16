import React, { useState, useEffect } from 'react';
import { Download, Plus, Search, Filter, TrendingUp, TrendingDown, LayoutDashboard, Database, Activity } from 'lucide-react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell } from 'recharts';
import { cn } from '../../lib/utils';
import { getDashboardStats } from '../../api/dashboardApi';

export default function DashboardPage() {
    const [stats, setStats] = useState({
        activePolicies: 0,
        totalClaims: 0,
        monthlyRevenue: 0,
        pendingApprovals: 0,
        historicalData: []
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const data = await getDashboardStats();
                setStats(data);
            } catch (err) {
                console.error('Failed to fetch dashboard stats:', err);
                // Fallback for demo purposes if backend is down
                setStats({
                    activePolicies: 124,
                    totalClaims: 42,
                    monthlyRevenue: 85400,
                    pendingApprovals: 8,
                    historicalData: [
                        { month: 'Jan', policies: 12, revenue: 15000 },
                        { month: 'Feb', policies: 18, revenue: 22000 },
                        { month: 'Mar', policies: 25, revenue: 31000 },
                        { month: 'Apr', policies: 32, revenue: 45000 },
                        { month: 'May', policies: 40, revenue: 52000 },
                        { month: 'Jun', policies: 45, revenue: 60000 },
                    ]
                });
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b'];

    const statCards = [
        { label: 'Active Policies', value: stats.activePolicies.toLocaleString(), trend: '+12%', color: 'bg-blue-500', icon: LayoutDashboard },
        { label: 'Total Claims', value: stats.totalClaims.toLocaleString(), trend: '+5%', color: 'bg-purple-500', icon: Activity },
        { label: 'Revenue (Aggregated)', value: `$${stats.monthlyRevenue.toLocaleString()}`, trend: '+18%', color: 'bg-green-500', icon: Database },
        { label: 'Pending Approval', value: stats.pendingApprovals.toLocaleString(), trend: '-2%', color: 'bg-orange-500', icon: Filter },
    ];

    return (
        <div className="space-y-8 pb-12">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-primary">Overview</h2>
                    <p className="text-muted text-lg mt-2 font-medium">Welcome back to your insurance management portal.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 bg-white border border-border px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-muted/5 transition-all shadow-sm group">
                        <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" /> Export
                    </button>
                    <button className="flex items-center gap-2 bg-accent text-accent-foreground px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-accent/20 hover:scale-[1.02] active:scale-95 transition-all">
                        <Plus className="w-4 h-4" /> New Policy
                    </button>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((stat, i) => (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        key={stat.label}
                        className="bg-white p-7 rounded-3xl border border-border shadow-sm hover:shadow-xl transition-all relative overflow-hidden group"
                    >
                        {loading && <div className="absolute inset-0 bg-white/60 backdrop-blur-sm z-10 flex items-center justify-center animate-pulse" />}
                        <div className="flex justify-between items-start mb-4">
                            <div className={cn("p-3 rounded-2xl", stat.color, "bg-opacity-10")}>
                                <stat.icon className={cn("w-6 h-6", stat.color.replace('bg-', 'text-'))} />
                            </div>
                            <span className={cn(
                                "text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1",
                                stat.trend.startsWith('+') ? "text-green-600 bg-green-50" : "text-red-600 bg-red-50"
                            )}>
                                {stat.trend.startsWith('+') ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                                {stat.trend}
                            </span>
                        </div>
                        <p className="text-muted text-xs font-bold uppercase tracking-[0.1em]">{stat.label}</p>
                        <h3 className="text-3xl font-black text-primary mt-2">{stat.value}</h3>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white p-8 rounded-[40px] border border-border shadow-sm">
                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <h3 className="text-xl font-bold text-primary">Revenue Growth</h3>
                            <p className="text-muted text-sm font-medium">Monthly performance analytics</p>
                        </div>
                        <select className="bg-muted/5 border-none text-xs font-bold px-4 py-2 rounded-xl outline-none">
                            <option>Last 6 Months</option>
                            <option>Last Year</option>
                        </select>
                    </div>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={stats.historicalData}>
                                <defs>
                                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis
                                    dataKey="month"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 500 }}
                                    dy={10}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 500 }}
                                    tickFormatter={(value) => `$${value / 1000}k`}
                                />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: '#fff',
                                        borderRadius: '16px',
                                        border: '1px solid #e2e8f0',
                                        boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'
                                    }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="revenue"
                                    stroke="#3b82f6"
                                    strokeWidth={4}
                                    fillOpacity={1}
                                    fill="url(#colorRevenue)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white p-8 rounded-[40px] border border-border shadow-sm">
                    <h3 className="text-xl font-bold text-primary mb-2">Policy Distribution</h3>
                    <p className="text-muted text-sm font-medium mb-8">Type based allocation</p>
                    <div className="h-[250px] w-full relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={[
                                        { name: 'Life', value: 400 },
                                        { name: 'Health', value: 300 },
                                        { name: 'Auto', value: 300 },
                                        { name: 'Home', value: 200 },
                                    ]}
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={8}
                                    dataKey="value"
                                >
                                    {COLORS.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} cornerRadius={4} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                            <span className="text-2xl font-black text-primary">1,200</span>
                            <span className="text-[10px] font-bold text-muted uppercase tracking-widest">Total</span>
                        </div>
                    </div>
                    <div className="space-y-3 mt-6">
                        {['Life', 'Health', 'Auto', 'Home'].map((type, i) => (
                            <div key={type} className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                                    <span className="text-sm font-bold text-gray-700">{type}</span>
                                </div>
                                <span className="text-sm font-black text-primary">{[33, 25, 25, 17][i]}%</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-[40px] border border-border overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="p-8 border-b border-border flex justify-between items-center bg-muted/5">
                    <div>
                        <h3 className="font-bold text-xl text-primary">Recent Claims Activity</h3>
                        <p className="text-muted text-sm mt-1">Latest claim submissions across all departments</p>
                    </div>
                    <div className="flex gap-2">
                        <button className="p-2.5 hover:bg-white rounded-xl transition-all border border-transparent hover:border-border shadow-sm">
                            <Filter className="w-4 h-4 text-muted" />
                        </button>
                        <button className="p-2.5 hover:bg-white rounded-xl transition-all border border-transparent hover:border-border shadow-sm">
                            <Search className="w-4 h-4 text-muted" />
                        </button>
                    </div>
                </div>
                <div className="px-8 pb-8 overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="text-left text-muted text-[11px] font-bold uppercase tracking-[0.2em] border-b border-border">
                                <th className="py-6 px-4">Policy Holder</th>
                                <th className="py-6 px-4">Policy No</th>
                                <th className="py-6 px-4">Status</th>
                                <th className="py-6 px-4 text-right">Amount</th>
                                <th className="py-6 px-4 text-right">Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {[
                                { name: 'John Doe', policy: 'POL-8273', status: 'Approved', amount: '$4,200', date: 'Oct 12, 2024' },
                                { name: 'Jane Smith', policy: 'POL-1922', status: 'Pending', amount: '$12,500', date: 'Oct 11, 2024' },
                                { name: 'Robert Brown', policy: 'POL-9938', status: 'Under Review', amount: '$850', date: 'Oct 10, 2024' },
                            ].map((claim, i) => (
                                <tr key={claim.policy} className="group hover:bg-muted/5 transition-colors">
                                    <td className="py-6 px-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-xl bg-muted/10 flex items-center justify-center text-xs font-bold text-primary group-hover:bg-accent group-hover:text-white transition-all">
                                                {claim.name.split(' ').map(n => n[0]).join('')}
                                            </div>
                                            <span className="font-bold text-primary">{claim.name}</span>
                                        </div>
                                    </td>
                                    <td className="py-6 px-4 text-muted font-medium">{claim.policy}</td>
                                    <td className="py-6 px-4">
                                        <span className={cn(
                                            "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                                            claim.status === 'Approved' ? "bg-green-100 text-green-700" :
                                                claim.status === 'Pending' ? "bg-amber-100 text-amber-700" : "bg-blue-100 text-blue-700"
                                        )}>
                                            {claim.status}
                                        </span>
                                    </td>
                                    <td className="py-6 px-4 font-black text-primary text-right">{claim.amount}</td>
                                    <td className="py-6 px-4 text-muted font-medium text-right">{claim.date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

