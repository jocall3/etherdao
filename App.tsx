
import React, { useState, useEffect } from 'react';
import { Proposal, UserProfile, TreasuryAsset, Delegate, GovernanceMetric } from './types';
import { mockProposals, mockTreasury, mockDelegates, mockUserProfile, mockMetrics } from './mockData';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DaoGovernanceView from './components/DaoGovernanceView';

const App: React.FC = () => {
    const [activeView, setActiveView] = useState<'dashboard' | 'proposals' | 'treasury' | 'delegates'>('dashboard');
    const [proposals, setProposals] = useState<Proposal[]>(mockProposals);
    const [userProfile, setUserProfile] = useState<UserProfile>(mockUserProfile);
    const [treasury, setTreasury] = useState<TreasuryAsset[]>(mockTreasury);
    const [delegates, setDelegates] = useState<Delegate[]>(mockDelegates);
    const [metrics] = useState<GovernanceMetric[]>(mockMetrics);
    const [isWalletConnected, setIsWalletConnected] = useState(false);

    const connectWallet = () => {
        setIsWalletConnected(true);
    };

    return (
        <div className="flex min-h-screen bg-[#0b0f1a] text-slate-200">
            <Sidebar activeView={activeView} setActiveView={setActiveView} />
            
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <Header 
                    isConnected={isWalletConnected} 
                    onConnect={connectWallet} 
                    profile={userProfile} 
                />
                
                <main className="flex-1 overflow-y-auto p-4 md:p-8 space-y-8">
                    <DaoGovernanceView 
                        proposals={proposals}
                        treasury={treasury}
                        delegates={delegates}
                        metrics={metrics}
                        userProfile={userProfile}
                    />
                </main>
            </div>
        </div>
    );
};

export default App;
