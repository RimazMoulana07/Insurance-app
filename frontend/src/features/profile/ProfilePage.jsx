import React from 'react';
import { User, Mail, Shield, ShieldCheck, MapPin, Phone, Bell, Lock, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProfilePage() {
    const user = {
        name: 'Insurance Admin',
        email: 'admin@insurance-platform.com',
        role: 'SUPER_ADMIN',
        location: 'New York, USA',
        phone: '+1 (555) 000-1234',
        joinedDate: 'January 2024'
    };

    return (
        <div className="space-y-8 pb-12">
            <header>
                <h2 className="text-3xl font-bold tracking-tight text-primary">User Profile</h2>
                <p className="text-muted text-lg mt-2 font-medium">Manage your personal information and security settings.</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Profile Card */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="lg:col-span-1 space-y-6"
                >
                    <div className="bg-white p-8 rounded-[40px] border border-border shadow-sm text-center">
                        <div className="w-32 h-32 rounded-[40px] bg-accent/10 border border-accent/20 flex items-center justify-center mx-auto mb-6 shadow-inner relative group cursor-pointer overflow-hidden">
                            <span className="text-4xl font-black text-accent group-hover:scale-110 transition-transform">AD</span>
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                                <span className="text-white text-[10px] font-bold uppercase tracking-widest">Update</span>
                            </div>
                        </div>
                        <h3 className="text-2xl font-bold text-primary">{user.name}</h3>
                        <p className="text-accent font-bold text-xs uppercase tracking-widest mt-1">{user.role}</p>

                        <div className="mt-8 pt-8 border-t border-dashed border-border space-y-4">
                            <div className="flex items-center gap-3 text-muted text-sm font-medium">
                                <Mail className="w-4 h-4" /> {user.email}
                            </div>
                            <div className="flex items-center gap-3 text-muted text-sm font-medium">
                                <MapPin className="w-4 h-4" /> {user.location}
                            </div>
                            <div className="flex items-center gap-3 text-muted text-sm font-medium">
                                <Phone className="w-4 h-4" /> {user.phone}
                            </div>
                        </div>

                        <button className="w-full mt-8 flex items-center justify-center gap-2 bg-red-50 text-red-600 px-6 py-4 rounded-2xl font-bold hover:bg-red-100 transition-all">
                            <LogOut className="w-4 h-4" /> Sign Out
                        </button>
                    </div>

                    <div className="bg-white p-8 rounded-[40px] border border-border shadow-sm">
                        <h4 className="font-bold text-lg mb-4">Security Status</h4>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between p-4 bg-green-50 rounded-2xl border border-green-100">
                                <div className="flex items-center gap-3">
                                    <ShieldCheck className="w-5 h-5 text-green-600" />
                                    <span className="text-sm font-bold text-green-700">MFA Enabled</span>
                                </div>
                                <Activity className="w-4 h-4 text-green-600" />
                            </div>
                            <div className="flex items-center justify-between p-4 bg-muted/5 rounded-2xl border border-border">
                                <div className="flex items-center gap-3">
                                    <Lock className="w-5 h-5 text-muted" />
                                    <span className="text-sm font-bold text-primary">Last login: 2h ago</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Settings Section */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="lg:col-span-2 space-y-8"
                >
                    <div className="bg-white p-8 rounded-[40px] border border-border shadow-sm">
                        <h3 className="text-xl font-bold text-primary mb-6">Account Settings</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-muted">Full Name</label>
                                <input defaultValue={user.name} className="w-full bg-white border border-border px-4 py-3 rounded-xl text-sm font-bold outline-none focus:border-accent transition-colors" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-muted">Email Address</label>
                                <input defaultValue={user.email} className="w-full bg-white border border-border px-4 py-3 rounded-xl text-sm font-bold outline-none focus:border-accent transition-colors" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-muted">Phone Number</label>
                                <input defaultValue={user.phone} className="w-full bg-white border border-border px-4 py-3 rounded-xl text-sm font-bold outline-none focus:border-accent transition-colors" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-muted">Office Location</label>
                                <input defaultValue={user.location} className="w-full bg-white border border-border px-4 py-3 rounded-xl text-sm font-bold outline-none focus:border-accent transition-colors" />
                            </div>
                        </div>
                        <button className="mt-8 bg-accent text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-accent/20 hover:scale-[1.02] active:scale-95 transition-all">
                            Save Changes
                        </button>
                    </div>

                    <div className="bg-white p-8 rounded-[40px] border border-border shadow-sm overflow-hidden">
                        <h3 className="text-xl font-bold text-primary mb-6">Notification Preferences</h3>
                        <div className="space-y-4">
                            {[
                                { title: 'New Claim Alerts', desc: 'Get notified for every new claim submission', icon: Bell },
                                { title: 'Policy Renewals', desc: 'Reminders for upcoming policy expirations', icon: Calendar },
                                { title: 'Security Notifications', desc: 'Alerts about unusual account activity', icon: Shield },
                            ].map((item, i) => (
                                <div key={i} className="flex items-center justify-between p-4 rounded-3xl hover:bg-muted/5 transition-colors group cursor-pointer">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 bg-muted/5 rounded-2xl group-hover:bg-white transition-colors">
                                            <item.icon className="w-5 h-5 text-muted" />
                                        </div>
                                        <div>
                                            <h5 className="font-bold text-primary">{item.title}</h5>
                                            <p className="text-xs text-muted font-medium">{item.desc}</p>
                                        </div>
                                    </div>
                                    <div className="w-12 h-6 bg-accent/10 rounded-full relative flex items-center px-1">
                                        <div className="w-4 h-4 bg-accent rounded-full absolute right-1 shadow-sm" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
