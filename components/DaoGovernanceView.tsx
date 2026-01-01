
import React, { useState } from 'react';
import { Proposal, TreasuryAsset, Delegate, GovernanceMetric, UserProfile } from '../types';
import ProposalCard from './ProposalCard';
import MetricCard from './MetricCard';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import GeminiWidget from './GeminiWidget';

interface ViewProps {
    proposals: Proposal[];
    treasury: TreasuryAsset[];
    delegates: Delegate[];
    metrics: GovernanceMetric[];
    userProfile: UserProfile;
}

const DaoGovernanceView: React.FC<ViewProps> = ({ proposals, treasury, delegates, metrics, userProfile }) => {
    const [selectedTab, setSelectedTab] = useState<'active' | 'all'>('active');

    const activeProposals = proposals.filter(p => p.status === 'Active');
    const displayProposals = selectedTab === 'active' ? activeProposals : proposals;

    const totalTreasury = treasury.reduce((acc, curr) => acc + curr.usdValue, 0);

    return (
        <div className="space-y-8 pb-12">
            {/* Top Stat Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <MetricCard title="Treasury Value" value={`$${(totalTreasury / 1000000).toFixed(1)}M`} trend="+4.2%" icon="💎" />
                <MetricCard title="Active Proposals" value={activeProposals.length.toString()} trend="0" icon="📜" />
                <MetricCard title="Total Voters" value="4,821" trend="+12.5%" icon="👥" />
                <MetricCard title="Staking Yield" value="4.8%" trend="+0.1%" icon="🌱" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content: Proposals */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-bold">Governance Proposals</h2>
                        <div className="flex bg-slate-800/40 p-1 rounded-xl border border-white/5">
                            <button 
                                onClick={() => setSelectedTab('active')}
                                className={`px-4 py-1.5 rounded-lg text-sm font-bold transition-all ${selectedTab === 'active' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400'}`}
                            >
                                Active
                            </button>
                            <button 
                                onClick={() => setSelectedTab('all')}
                                className={`px-4 py-1.5 rounded-lg text-sm font-bold transition-all ${selectedTab === 'all' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400'}`}
                            >
                                All
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6">
                        {displayProposals.map(proposal => (
                            <ProposalCard key={proposal.id} proposal={proposal} />
                        ))}
                    </div>
                </div>

                {/* Sidebar Content */}
                <div className="space-y-8">
                    {/* Treasury Allocation Chart */}
                    <div className="glass p-6 rounded-3xl">
                        <h3 className="text-lg font-bold mb-6">Participation Rate</h3>
                        <div className="h-48 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={metrics}>
                                    <defs>
                                        <linearGradient id="colorParticipate" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                                            <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                                        </linearGradient>
                                    </defs>
                                    <Area type="monotone" dataKey="participationRate" stroke="#6366f1" fillOpacity={1} fill="url(#colorParticipate)" />
                                    <Tooltip 
                                        contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px' }}
                                        labelStyle={{ color: '#94a3b8' }}
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Gemini AI Widget */}
                    <GeminiWidget metrics={metrics} proposals={proposals} />

                    {/* Top Delegates */}
                    <div className="glass p-6 rounded-3xl">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold">Top Delegates</h3>
                            <button className="text-xs font-bold text-indigo-400 hover:text-indigo-300">View All</button>
                        </div>
                        <div className="space-y-4">
                            {delegates.slice(0, 4).map(delegate => (
                                <div key={delegate.address} className="flex items-center justify-between p-3 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/[0.08] transition-all cursor-pointer">
                                    <div className="flex items-center space-x-3">
                                        <img src={delegate.image} className="w-10 h-10 rounded-xl" alt="" />
                                        <div>
                                            <p className="text-sm font-bold">{delegate.name}</p>
                                            <p className="text-xs text-slate-500">{(delegate.votingPower / 1000000).toFixed(1)}M VP</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs font-bold text-green-400">{(delegate.forRate * 100).toFixed(0)}% For</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DaoGovernanceView;
