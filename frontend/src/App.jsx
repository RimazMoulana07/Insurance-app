import React, { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import DashboardPage from './features/dashboard/DashboardPage';
import PoliciesPage from './features/policies/PoliciesPage';
import ClaimsPage from './features/claims/ClaimsPage';
import CustomersPage from './features/customers/CustomersPage';
import { Search, Bell, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="flex h-screen bg-background overflow-hidden font-sans">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 overflow-y-auto w-full relative">
        {/* Header */}
        <header className="h-20 flex items-center justify-between px-10 glass sticky top-0 z-40 border-b border-border/50 shadow-premium">

          <div className="flex-1 max-w-xl">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted group-focus-within:text-accent transition-colors" />
              <input
                type="text"
                placeholder="Search policies, claims, or customers..."
                className="w-full bg-muted/10 border-transparent border focus:border-accent/30 focus:bg-white pl-12 pr-4 py-3 rounded-2xl text-sm outline-none transition-all placeholder:text-muted/60"
              />
            </div>
          </div>
          <div className="flex items-center gap-6">
            <button className="p-3 bg-muted/10 hover:bg-muted/20 rounded-2xl transition-all relative group">
              <Bell className="w-5 h-5 text-muted group-hover:text-accent transition-colors" />
              <span className="absolute top-3 right-3 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </button>
            <div className="flex items-center gap-3 pl-6 border-l border-border">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-primary">Insurance Admin</p>
                <p className="text-[10px] text-muted font-bold uppercase tracking-widest">Portal Access</p>
              </div>
              <button
                onClick={() => setActiveTab('profile')}
                className="w-11 h-11 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center font-black text-accent shadow-inner hover:scale-105 transition-all active:scale-95"
              >
                AD
              </button>
            </div>
          </div>
        </header>

        {/* Content Section */}
        <div className="p-10 max-w-[1600px] mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              {activeTab === 'dashboard' ? <DashboardPage /> :
                activeTab === 'policies' ? <PoliciesPage /> :
                  activeTab === 'claims' ? <ClaimsPage /> :
                    activeTab === 'customers' ? <CustomersPage /> :
                      activeTab === 'profile' ? <ProfilePage /> : (
                        <div className="py-20 text-center bg-white rounded-[40px] border border-border shadow-sm">
                          <div className="w-24 h-24 bg-muted/5 rounded-full flex items-center justify-center mx-auto mb-8">
                            <ShieldCheck className="w-12 h-12 text-muted/40" />
                          </div>
                          <h2 className="text-3xl font-black text-primary">{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h2>
                          <p className="text-muted mt-3 font-medium text-lg">Detailed module implementation coming soon.</p>
                          <button className="mt-8 bg-accent text-white px-8 py-3 rounded-2xl font-bold shadow-lg shadow-accent/20 hover:scale-105 transition-all">
                            Back to Dashboard
                          </button>
                        </div>
                      )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

export default App;
