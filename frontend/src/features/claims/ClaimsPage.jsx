import React, { useState } from 'react';
import { Search, Plus, Filter, AlertCircle, CheckCircle2, Clock, DollarSign, FileText } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

const claims_mock = [
    { id: 1, claimNumber: 'CLM-2024-551', policy: 'POL-2024-001', type: 'Life', amount: '$45,000', status: 'Approved', date: 'Oct 12, 2024', desc: 'Medical complication claim.' },
    { id: 2, claimNumber: 'CLM-2024-552', policy: 'POL-2024-002', type: 'Auto', amount: '$3,200', status: 'Under Review', date: 'Oct 11, 2024', desc: 'Rear-end collision damage.' },
    { id: 3, claimNumber: 'CLM-2024-553', policy: 'POL-2024-004', type: 'Home', amount: '$12,500', status: 'Pending', date: 'Oct 10, 2024', desc: 'Water damage in basement.' },
];

export default function ClaimsPage() {
    const [activeFilter, setActiveFilter] = useState('All');

    return (
        <div className="space-y-8 pb-12">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-primary">Claims Center</h2>
                    <p className="text-muted text-lg mt-2">Track, review, and process insurance claims efficiently.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 bg-accent text-accent-foreground px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-accent/20 hover:scale-[1.02] transition-all">
                        <Plus className="w-4 h-4" /> File New Claim
                    </button>
                </div>
            </header>

            {/* Filters */}
            <div className="flex gap-2 bg-muted/10 p-1 rounded-2xl w-fit">
                {['All', 'Pending', 'Under Review', 'Approved'].map(filter => (
                    <button
                        key={filter}
                        onClick={() => setActiveFilter(filter)}
                        className={cn(
                            "px-5 py-2 rounded-xl text-sm font-semibold transition-all",
                            activeFilter === filter ? "bg-white shadow-sm text-accent" : "text-muted hover:text-foreground"
                        )}
                    >
                        {filter}
                    </button>
                ))}
            </div>

            <div className="bg-white rounded-3xl border border-border shadow-sm overflow-hidden">
                <div className="p-6 border-b border-border bg-muted/5 flex items-center justify-between">
                    <h3 className="font-bold flex items-center gap-2">
                        <FileText className="w-5 h-5 text-accent" /> Recent Claims
                    </h3>
                    <p className="text-sm text-muted">Showing {claims_mock.length} total claims</p>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="text-left text-muted text-[11px] font-bold uppercase tracking-[0.1em] border-b border-border">
                                <th className="px-6 py-4">Claim ID</th>
                                <th className="px-6 py-4">Policy</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Amount</th>
                                <th className="px-6 py-4">Submission Date</th>
                                <th className="px-6 py-4"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {claims_mock.map((claim, i) => (
                                <motion.tr
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    key={claim.id}
                                    className="group hover:bg-muted/5 transition-colors cursor-pointer"
                                >
                                    <td className="px-6 py-5">
                                        <p className="font-bold text-gray-900">{claim.claimNumber}</p>
                                        <p className="text-[10px] text-muted italic">{claim.desc}</p>
                                    </td>
                                    <td className="px-6 py-5 font-medium">{claim.policy}</td>
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-2">
                                            {claim.status === 'Approved' ? <CheckCircle2 className="w-4 h-4 text-green-500" /> :
                                                claim.status === 'Pending' ? <Clock className="w-4 h-4 text-amber-500" /> :
                                                    <AlertCircle className="w-4 h-4 text-blue-500" />}
                                            <span className={cn(
                                                "text-xs font-bold",
                                                claim.status === 'Approved' ? "text-green-600" :
                                                    claim.status === 'Pending' ? "text-amber-600" : "text-blue-600"
                                            )}>
                                                {claim.status}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 font-bold text-gray-800">{claim.amount}</td>
                                    <td className="px-6 py-5 text-muted text-sm">{claim.date}</td>
                                    <td className="px-6 py-5 text-right">
                                        <button className="text-accent text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                                            Manage
                                        </button>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
