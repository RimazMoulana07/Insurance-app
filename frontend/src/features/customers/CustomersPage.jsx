import React, { useState } from 'react';
import { Search, Plus, Filter, Users, Mail, Phone, MapPin, ExternalLink, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

const customers_mock = [
    { id: 1, name: 'John Doe', email: 'john.doe@example.com', phone: '+1 234 567 890', location: 'New York, USA', policies: 2, status: 'Active' },
    { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com', phone: '+1 987 654 321', location: 'London, UK', policies: 1, status: 'Active' },
    { id: 3, name: 'Mike Ross', email: 'mike.ross@pearson-specter.com', phone: '+1 555 123 456', location: 'Chicago, USA', policies: 3, status: 'High Value' },
    { id: 4, name: 'Sarah Connor', email: 'sarah.c@tech.com', phone: '+1 444 777 888', location: 'Los Angeles, USA', policies: 1, status: 'Lead' },
];

export default function CustomersPage() {
    return (
        <div className="space-y-8 pb-12">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-primary">Customer CRM</h2>
                    <p className="text-muted text-lg mt-2">Manage customer relationships and policy ownership.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 bg-accent text-accent-foreground px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-accent/20 hover:scale-[1.02] transition-all">
                        <Plus className="w-4 h-4" /> Add Customer
                    </button>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                {customers_mock.map((customer, i) => (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        key={customer.id}
                        className="bg-white border border-border p-6 rounded-3xl shadow-sm hover:shadow-xl hover:border-accent/10 transition-all group"
                    >
                        <div className="flex justify-between items-start mb-6">
                            <div className="w-14 h-14 bg-muted/10 rounded-2xl flex items-center justify-center font-bold text-xl text-accent group-hover:bg-accent group-hover:text-white transition-all">
                                {customer.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <span className={cn(
                                "px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase",
                                customer.status === 'High Value' ? "bg-purple-100 text-purple-700" :
                                    customer.status === 'Lead' ? "bg-blue-100 text-blue-700" : "bg-green-100 text-green-700"
                            )}>
                                {customer.status}
                            </span>
                        </div>

                        <h3 className="font-bold text-lg mb-1">{customer.name}</h3>
                        <div className="space-y-2 mb-6">
                            <div className="flex items-center gap-2 text-muted text-sm">
                                <Mail className="w-3.5 h-3.5" /> {customer.email}
                            </div>
                            <div className="flex items-center gap-2 text-muted text-sm">
                                <Phone className="w-3.5 h-3.5" /> {customer.phone}
                            </div>
                            <div className="flex items-center gap-2 text-muted text-sm">
                                <MapPin className="w-3.5 h-3.5" /> {customer.location}
                            </div>
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-border">
                            <div className="flex items-center gap-2">
                                <Shield className="w-4 h-4 text-accent" />
                                <span className="text-sm font-bold">{customer.policies} Policies</span>
                            </div>
                            <button className="p-2 hover:bg-muted/10 rounded-lg text-muted hover:text-accent transition-colors">
                                <ExternalLink className="w-4 h-4" />
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
