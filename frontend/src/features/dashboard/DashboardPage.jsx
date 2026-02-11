import React from 'react';
import { Download, Plus, Search, Filter } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

export default function DashboardPage() {
    return (
        <div className="space-y-8 pb-12">
            <header className="flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-primary">Overview</h2>
                    <p className="text-muted text-lg mt-2 font-medium">Welcome back to your insurance management portal.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 bg-white border border-border px-4 py-2 rounded-xl text-sm font-semibold hover:bg-muted/5 transition-all shadow-sm">
                        <Download className="w-4 h-4" /> Export Report
                    </button>
                    <button className="flex items-center gap-2 bg-accent text-accent-foreground px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-accent/20 hover:scale-[1.02] active:scale-95 transition-all">
                        <Plus className="w-4 h-4" /> New Policy
                    </button>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Active Policies', value: '1,284', trend: '+12%', color: 'bg-blue-500' },
                    { label: 'Total Claims', value: '432', trend: '+5%', color: 'bg-purple-500' },
                    { label: 'Revenue (MTD)', value: '$254,000', trend: '+18%', color: 'bg-green-500' },
                    { label: 'Pending Approval', value: '23', trend: '-2%', color: 'bg-orange-500' },
                ].map((stat, i) => (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        key={stat.label}
                        className="bg-white p-7 rounded-3xl border border-border shadow-sm hover:shadow-xl transition-all relative overflow-hidden group"
                    >
                        <div className={`absolute top-0 right-0 w-24 h-24 -mt-8 -mr-8 rounded-full ${stat.color} opacity-[0.03] group-hover:scale-150 transition-transform duration-500`} />
                        <p className="text-muted text-xs font-bold uppercase tracking-[0.2em]">{stat.label}</p>
                        <div className="flex items-baseline gap-3 mt-4">
                            <h3 className="text-3xl font-black text-primary">{stat.value}</h3>
                            <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full", stat.trend.startsWith('+') ? "text-green-600 bg-green-50" : "text-red-600 bg-red-50")}>
                                {stat.trend}
                            </span>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="bg-white rounded-3xl border border-border overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <div className="p-6 border-b border-border flex justify-between items-center bg-muted/5">
                    <h3 className="font-bold text-lg">Recent Claims Activity</h3>
                    <div className="flex gap-2">
                        <button className="p-2 hover:bg-white rounded-lg transition-colors border border-transparent hover:border-border">
                            <Filter className="w-4 h-4 text-muted" />
                        </button>
                        <button className="p-2 hover:bg-white rounded-lg transition-colors border border-transparent hover:border-border">
                            <Search className="w-4 h-4 text-muted" />
                        </button>
                    </div>
                </div>
                <div className="p-6 overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="text-left text-muted text-[11px] font-bold uppercase tracking-widest border-b border-border">
                                <th className="pb-4 pt-0 px-4">Policy Holder</th>
                                <th className="pb-4 pt-0 px-4">Policy No</th>
                                <th className="pb-4 pt-0 px-4">Status</th>
                                <th className="pb-4 pt-0 px-4">Amount</th>
                                <th className="pb-4 pt-0 px-4">Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {[
                                { name: 'John Doe', policy: 'POL-8273', status: 'Approved', amount: '$4,200', date: 'Oct 12, 2024' },
                                { name: 'Jane Smith', policy: 'POL-1922', status: 'Pending', amount: '$12,500', date: 'Oct 11, 2024' },
                                { name: 'Robert Brown', policy: 'POL-9938', status: 'Under Review', amount: '$850', date: 'Oct 10, 2024' },
                            ].map((claim, i) => (
                                <tr key={claim.policy} className="group hover:bg-muted/5 transition-colors">
                                    <td className="py-5 px-4 font-bold text-primary">{claim.name}</td>
                                    <td className="py-5 px-4 text-muted font-medium">{claim.policy}</td>
                                    <td className="py-5 px-4">
                                        <span className={cn(
                                            "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                                            claim.status === 'Approved' ? "bg-green-100 text-green-700" :
                                                claim.status === 'Pending' ? "bg-amber-100 text-amber-700" : "bg-blue-100 text-blue-700"
                                        )}>
                                            {claim.status}
                                        </span>
                                    </td>
                                    <td className="py-5 px-4 font-black text-primary">{claim.amount}</td>
                                    <td className="py-5 px-4 text-muted font-medium">{claim.date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
