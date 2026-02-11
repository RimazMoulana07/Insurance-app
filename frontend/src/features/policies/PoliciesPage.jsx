import React, { useState, useEffect } from 'react';
import { Search, Plus, Filter, MoreVertical, ShieldCheck, Calendar, DollarSign, Tag } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';
import { getPolicies } from '../../api/policyApi';

export default function PoliciesPage() {
    const [policies, setPolicies] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPolicies = async () => {
            try {
                const data = await getPolicies();
                setPolicies(data);
            } catch (err) {
                console.error('Failed to fetch policies:', err);
                // Fallback to mock data if backend not reachable
                setPolicies([
                    { id: 1, policyNumber: 'POL-2024-001', type: 'Life Insurance', coverageAmount: 500000, premium: 1200, status: 'Active', holder: 'John Doe', endDate: '2025-12-31' },
                ]);
            } finally {
                setLoading(false);
            }
        };
        fetchPolicies();
    }, []);

    return (
        <div className="space-y-8 pb-12">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-primary">Policies</h2>
                    <p className="text-muted text-lg mt-2">Manage and monitor insurance policies across your organization.</p>
                </div>
                <div className="flex gap-3">
                    <div className="relative group">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted group-focus-within:text-accent transition-colors" />
                        <input
                            type="text"
                            placeholder="Search policy number..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="bg-white border border-border focus:border-accent/30 focus:bg-white pl-10 pr-4 py-2.5 rounded-xl text-sm outline-none transition-all shadow-sm w-full md:w-64"
                        />
                    </div>
                    <button className="flex items-center gap-2 bg-accent text-accent-foreground px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-accent/20 hover:scale-[1.02] active:scale-95 transition-all">
                        <Plus className="w-4 h-4" /> Issue Policy
                    </button>
                </div>
            </header>

            {loading ? (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-pulse">
                    {[1, 2, 3].map(i => <div key={i} className="h-64 bg-muted/10 rounded-3xl border border-border" />)}
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-6">
                    {policies.map((policy, i) => (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.05 }}
                            key={policy.id}
                            className="bg-white border border-border p-6 rounded-3xl shadow-sm hover:shadow-xl transition-all group relative overflow-hidden"
                        >
                            <div className="absolute top-6 right-6">
                                <span className={cn(
                                    "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                                    policy.status === 'Active' || policy.status === 'ACTIVE' ? "bg-green-100 text-green-700" :
                                        policy.status === 'Pending' || policy.status === 'PENDING' ? "bg-amber-100 text-amber-700" : "bg-red-100 text-red-700"
                                )}>
                                    {policy.status}
                                </span>
                            </div>

                            <div className="flex items-start gap-4 mb-6">
                                <div className="w-12 h-12 bg-muted/5 rounded-2xl flex items-center justify-center group-hover:bg-accent/10 transition-colors">
                                    <ShieldCheck className="w-6 h-6 text-muted group-hover:text-accent transition-colors" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">{policy.type}</h3>
                                    <p className="text-muted text-sm font-medium">{policy.policyNumber}</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-y-4 mb-6">
                                <div className="space-y-1">
                                    <p className="text-[10px] uppercase text-muted tracking-widest font-bold">Coverage</p>
                                    <div className="flex items-center gap-1.5 font-bold text-gray-800">
                                        <DollarSign className="w-3.5 h-3.5 text-accent" />
                                        {policy.coverageAmount?.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] uppercase text-muted tracking-widest font-bold">Premium</p>
                                    <div className="flex items-center gap-1.5 font-bold text-gray-800">
                                        <Tag className="w-3.5 h-3.5 text-accent" />
                                        {policy.premium?.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] uppercase text-muted tracking-widest font-bold">Holder</p>
                                    <p className="font-bold text-gray-800">{policy.owner?.firstName || policy.holder || 'N/A'}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] uppercase text-muted tracking-widest font-bold">Expiry Date</p>
                                    <div className="flex items-center gap-1.5 font-bold text-gray-800">
                                        <Calendar className="w-3.5 h-3.5 text-accent" />
                                        {policy.endDate || policy.expiry}
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4 border-t border-dashed border-border flex justify-between items-center">
                                <button className="text-accent text-sm font-bold hover:underline">View Details</button>
                                <button className="p-2 hover:bg-muted/10 rounded-lg">
                                    <MoreVertical className="w-4 h-4 text-muted" />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
}
