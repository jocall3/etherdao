
import React from 'react';

interface SidebarProps {
    activeView: string;
    setActiveView: (view: any) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView }) => {
    const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: '📊' },
        { id: 'proposals', label: 'Proposals', icon: '📜' },
        { id: 'treasury', label: 'Treasury', icon: '💎' },
        { id: 'delegates', label: 'Delegates', icon: '👥' },
    ];

    return (
        <aside className="w-64 glass hidden lg:flex flex-col border-r border-white/5">
            <div className="p-8">
                <div className="flex items-center space-x-3 mb-10">
                    <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
                        <span className="text-xl">⚡</span>
                    </div>
                    <h1 className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                        EtherDAO
                    </h1>
                </div>

                <nav className="space-y-2">
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveView(item.id)}
                            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                                activeView === item.id 
                                    ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-500/20 shadow-lg shadow-indigo-500/5' 
                                    : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                            }`}
                        >
                            <span className="text-xl opacity-70 group-hover:opacity-100 transition-opacity">
                                {item.icon}
                            </span>
                            <span className="font-medium">{item.label}</span>
                        </button>
                    ))}
                </nav>
            </div>

            <div className="mt-auto p-8">
                <div className="p-4 bg-slate-800/40 rounded-2xl border border-white/5">
                    <p className="text-xs text-slate-500 mb-2 uppercase tracking-wider font-semibold">Governance Stats</p>
                    <div className="flex justify-between items-end">
                        <p className="text-xl font-bold">1.2M</p>
                        <p className="text-xs text-green-400 font-medium">+12%</p>
                    </div>
                    <p className="text-xs text-slate-400 mt-1 font-medium">Weekly Voters</p>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
