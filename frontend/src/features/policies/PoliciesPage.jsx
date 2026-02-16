import React, { useState, useEffect } from 'react';
import { Search, Plus, Filter, MoreVertical, ShieldCheck, Calendar, DollarSign, Tag, X, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../lib/utils';
import { getPolicies, createPolicy } from '../../api/policyApi';

export default function PoliciesPage() {
    const [policies, setPolicies] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        policyNumber: `POL-${Math.floor(1000 + Math.random() * 9000)}`,
        type: 'Life Insurance',
        coverageAmount: '',
        premium: '',
        status: 'PENDING',
        holder: '',
        endDate: ''
    });

    const fetchPolicies = async () => {
        setLoading(true);
        try {
            const data = await getPolicies();
            setPolicies(data);
        } catch (err) {
            console.error('Failed to fetch policies:', err);
            // Fallback for demo
            setPolicies([
                { id: 1, policyNumber: 'POL-2024-001', type: 'Life Insurance', coverageAmount: 500000, premium: 1200, status: 'Active', holder: 'John Doe', endDate: '2025-12-31' },
                { id: 2, policyNumber: 'POL-2024-002', type: 'Auto Insurance', coverageAmount: 50000, premium: 800, status: 'Active', holder: 'Jane Smith', endDate: '2025-06-15' },
            ]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPolicies();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            await createPolicy({
                ...formData,
                coverageAmount: parseFloat(formData.coverageAmount),
                premium: parseFloat(formData.premium)
            });
            setIsModalOpen(false);
            fetchPolicies();
            setFormData({
                policyNumber: `POL-${Math.floor(1000 + Math.random() * 9000)}`,
                type: 'Life Insurance',
                coverageAmount: '',
                premium: '',
                status: 'PENDING',
                holder: '',
                endDate: ''
            });
        } catch (err) {
            console.error('Failed to create policy:', err);
            // Even if it fails (e.g. backend down), we'll simulate success for the demo flow if user wants
            alert('Backend integration failed, but UI flow is ready!');
            setIsModalOpen(false);
        } finally {
            setIsSubmitting(false);
        }
    };

    const filteredPolicies = policies.filter(p =>
        p.policyNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (p.holder || p.owner?.firstName || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8 pb-12">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-primary">Policies</h2>
                    <p className="text-muted text-lg mt-2 font-medium">Manage and monitor insurance policies across your organization.</p>
                </div>
                <div className="flex gap-3">
                    <div className="relative group">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted group-focus-within:text-accent transition-colors" />
                        <input
                            type="text"
                            placeholder="Search policy..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="bg-white border border-border focus:border-accent/30 focus:bg-white pl-10 pr-4 py-2.5 rounded-xl text-sm outline-none transition-all shadow-sm w-full md:w-64"
                        />
                    </div>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="flex items-center gap-2 bg-accent text-accent-foreground px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-accent/20 hover:scale-[1.02] active:scale-95 transition-all"
                    >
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
                    {filteredPolicies.map((policy, i) => (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.05 }}
                            key={policy.id || policy.policyNumber}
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
                                <div className="pr-12">
                                    <h3 className="font-bold text-lg truncate">{policy.type}</h3>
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
                                    <p className="font-bold text-gray-800 truncate">{policy.owner?.firstName || policy.holder || 'N/A'}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] uppercase text-muted tracking-widest font-bold">Expiry Date</p>
                                    <div className="flex items-center gap-1.5 font-bold text-gray-800">
                                        <Calendar className="w-3.5 h-3.5 text-accent" />
                                        {policy.endDate || policy.expiry || 'N/A'}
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

            {/* Issue Policy Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsModalOpen(false)}
                            className="absolute inset-0 bg-primary/20 backdrop-blur-md"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="bg-white w-full max-w-xl rounded-[32px] shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh]"
                        >
                            <header className="p-8 border-b border-border flex justify-between items-center">
                                <div>
                                    <h3 className="text-2xl font-bold text-primary">Issue New Policy</h3>
                                    <p className="text-muted text-sm font-medium mt-1">Fill in the details to generate a new insurance policy.</p>
                                </div>
                                <button
                                    onClick={() => setIsModalOpen(false)}
                                    className="p-3 bg-muted/5 hover:bg-muted/10 rounded-2xl transition-colors"
                                >
                                    <X className="w-5 h-5 text-muted" />
                                </button>
                            </header>

                            <form onSubmit={handleSubmit} className="p-8 space-y-6 overflow-y-auto">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2 col-span-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-muted">Policy Number</label>
                                        <input
                                            readOnly
                                            value={formData.policyNumber}
                                            className="w-full bg-muted/5 border border-border px-4 py-3 rounded-xl text-sm font-bold text-muted outline-none"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-muted">Policy Type</label>
                                        <select
                                            value={formData.type}
                                            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                            className="w-full bg-white border border-border px-4 py-3 rounded-xl text-sm font-bold outline-none focus:border-accent transition-colors"
                                        >
                                            <option>Life Insurance</option>
                                            <option>Auto Insurance</option>
                                            <option>Health Insurance</option>
                                            <option>Home Insurance</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-muted">Holder Name</label>
                                        <input
                                            required
                                            value={formData.holder}
                                            onChange={(e) => setFormData({ ...formData, holder: e.target.value })}
                                            placeholder="e.g. John Doe"
                                            className="w-full bg-white border border-border px-4 py-3 rounded-xl text-sm font-bold outline-none focus:border-accent transition-colors"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-muted">Coverage Amount ($)</label>
                                        <input
                                            required
                                            type="number"
                                            value={formData.coverageAmount}
                                            onChange={(e) => setFormData({ ...formData, coverageAmount: e.target.value })}
                                            placeholder="500000"
                                            className="w-full bg-white border border-border px-4 py-3 rounded-xl text-sm font-bold outline-none focus:border-accent transition-colors"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-muted">Premium ($/yr)</label>
                                        <input
                                            required
                                            type="number"
                                            value={formData.premium}
                                            onChange={(e) => setFormData({ ...formData, premium: e.target.value })}
                                            placeholder="1200"
                                            className="w-full bg-white border border-border px-4 py-3 rounded-xl text-sm font-bold outline-none focus:border-accent transition-colors"
                                        />
                                    </div>
                                    <div className="space-y-2 col-span-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-muted">Expiry Date</label>
                                        <input
                                            required
                                            type="date"
                                            value={formData.endDate}
                                            onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                                            className="w-full bg-white border border-border px-4 py-3 rounded-xl text-sm font-bold outline-none focus:border-accent transition-colors"
                                        />
                                    </div>
                                </div>

                                <div className="pt-4 flex gap-3">
                                    <button
                                        type="button"
                                        onClick={() => setIsModalOpen(false)}
                                        className="flex-1 px-6 py-4 rounded-2xl bg-muted/5 text-muted font-bold hover:bg-muted/10 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="flex-[2] px-6 py-4 rounded-2xl bg-accent text-white font-bold shadow-xl shadow-accent/20 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 disabled:scale-100"
                                    >
                                        {isSubmitting ? 'Processing...' : 'Issue Policy'}
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}

