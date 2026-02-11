import React, { useState } from 'react';
import {
    BarChart3,
    ShieldCheck,
    FileText,
    Users,
    Settings,
    LogOut,
    ChevronLeft,
    ChevronRight,
    Menu
} from 'lucide-react';
import { doLogout, getUserInfo } from '../../lib/keycloak';
import { cn } from '../../lib/utils';

const navItems = [
    { icon: BarChart3, label: 'Dashboard', id: 'dashboard' },
    { icon: ShieldCheck, label: 'Policies', id: 'policies' },
    { icon: FileText, label: 'Claims', id: 'claims' },
    { icon: Users, label: 'Customers', id: 'customers' },
    { icon: Settings, label: 'Settings', id: 'settings' },
];

export default function Sidebar({ activeTab, setActiveTab }) {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const userInfo = getUserInfo();

    return (
        <aside
            className={cn(
                "h-screen bg-primary text-primary-foreground border-r border-border transition-all duration-300 flex flex-col z-50",
                isCollapsed ? "w-20" : "w-64"
            )}
        >
            <div className="p-6 flex items-center gap-3">
                <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5 text-accent-foreground" />
                </div>
                {!isCollapsed && <span className="font-bold text-xl tracking-tight truncate">InsurTech</span>}
            </div>

            <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
                {navItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={cn(
                            "w-full flex items-center gap-4 px-3 py-3 rounded-xl transition-all group",
                            activeTab === item.id
                                ? "bg-accent text-accent-foreground shadow-lg shadow-accent/20"
                                : "hover:bg-primary-foreground/10 text-muted"
                        )}
                    >
                        <item.icon className={cn("w-5 h-5 shrink-0 transition-transform group-hover:scale-110", activeTab === item.id ? "text-accent-foreground" : "text-muted")} />
                        {!isCollapsed && <span className="font-medium whitespace-nowrap">{item.label}</span>}
                    </button>
                ))}
            </nav>

            <div className="p-4 border-t border-primary-foreground/10 bg-primary/50">
                {!isCollapsed && (
                    <div className="mb-4 px-2">
                        <p className="text-[10px] text-muted uppercase tracking-[0.2em] mb-1">Authenticated</p>
                        <p className="font-semibold truncate text-sm">{userInfo?.preferred_username || 'User'}</p>
                    </div>
                )}

                <div className="flex flex-col gap-2">
                    <button
                        onClick={() => doLogout()}
                        className="w-full flex items-center gap-4 px-3 py-2 rounded-lg hover:bg-red-500/10 text-red-500 transition-colors"
                    >
                        <LogOut className="w-5 h-5 shrink-0" />
                        {!isCollapsed && <span className="text-sm font-medium">Logout</span>}
                    </button>

                    <button
                        onClick={() => setIsCollapsed(!isCollapsed)}
                        className="w-full flex items-center gap-4 px-3 py-2 rounded-lg hover:bg-primary-foreground/10 text-muted transition-colors"
                    >
                        {isCollapsed ? <ChevronRight className="w-5 h-5 shrink-0" /> : <ChevronLeft className="w-5 h-5 shrink-0" />}
                        {!isCollapsed && <span className="text-sm font-medium">Collapse</span>}
                    </button>
                </div>
            </div>
        </aside>
    );
}
