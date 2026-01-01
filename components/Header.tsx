
import React from 'react';
import { UserProfile } from '../types';

interface HeaderProps {
    isConnected: boolean;
    onConnect: () => void;
    profile: UserProfile;
}

const Header: React.FC<HeaderProps> = ({ isConnected, onConnect, profile }) => {
    return (
        <header className="h-20 glass border-b border-white/5 flex items-center justify-between px-8 z-20">
            <div className="flex-1 max-w-xl">
                <div className="relative group">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                        🔍
                    </span>
                    <input 
                        type="text" 
                        placeholder="Search proposals, delegates, or assets..." 
                        className="w-full bg-[#0f172a]/50 border border-white/5 rounded-2xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all placeholder:text-slate-600"
                    />
                </div>
            </div>

            <div className="flex items-center space-x-6">
                <div className="hidden md:flex items-center space-x-2 px-4 py-2 bg-slate-800/40 border border-white/5 rounded-2xl">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-sm font-medium text-slate-400">Mainnet</span>
                </div>

                {!isConnected ? (
                    <button 
                        onClick={onConnect}
                        className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl text-sm font-bold shadow-lg shadow-indigo-600/20 transition-all hover:scale-[1.02]"
                    >
                        Connect Wallet
                    </button>
                ) : (
                    <div className="flex items-center space-x-4">
                        <div className="text-right hidden sm:block">
                            <p className="text-xs font-bold text-slate-400">Balance</p>
                            <p className="text-sm font-bold text-indigo-400">250,000 ETHDA</p>
                        </div>
                        <div className="w-10 h-10 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center border border-white/10">
                            <span className="font-bold text-sm">JD</span>
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;
