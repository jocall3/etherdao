
import React, { useState } from 'react';
import { Proposal, ProposalStatus } from '../types';
import { analyzeProposal } from '../geminiService';

interface ProposalCardProps {
    proposal: Proposal;
}

const ProposalCard: React.FC<ProposalCardProps> = ({ proposal }) => {
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [aiData, setAiData] = useState<any>(null);

    const forPercent = (proposal.forVotes / proposal.totalVotes) * 100;
    const againstPercent = (proposal.againstVotes / proposal.totalVotes) * 100;

    const handleAnalyze = async () => {
        setIsAnalyzing(true);
        const data = await analyzeProposal(proposal.title + ". " + proposal.description);
        setAiData(data);
        setIsAnalyzing(false);
    };

    return (
        <div className="glass p-6 rounded-3xl border border-white/5 hover:border-white/10 transition-all group">
            <div className="flex justify-between items-start mb-4">
                <div className="flex items-center space-x-3">
                    <span className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${
                        proposal.status === ProposalStatus.Active ? 'bg-green-500/10 text-green-500' : 'bg-slate-700/50 text-slate-400'
                    }`}>
                        {proposal.status}
                    </span>
                    <span className="text-xs font-bold text-slate-500">{proposal.id}</span>
                </div>
                <button 
                    onClick={handleAnalyze}
                    disabled={isAnalyzing}
                    className="flex items-center space-x-2 px-3 py-1.5 bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-400 rounded-xl text-xs font-bold transition-all"
                >
                    <span>{isAnalyzing ? 'Analyzing...' : 'AI Insights'}</span>
                    <span>✨</span>
                </button>
            </div>

            <h3 className="text-xl font-bold mb-3 group-hover:text-indigo-400 transition-colors cursor-pointer">{proposal.title}</h3>
            <p className="text-sm text-slate-500 line-clamp-2 mb-6 leading-relaxed">
                {proposal.description}
            </p>

            {/* Voting Progress */}
            <div className="space-y-3 mb-6">
                <div className="flex justify-between text-xs font-bold">
                    <div className="flex items-center space-x-2">
                        <span className="text-green-400">For</span>
                        <span className="text-slate-500">{(proposal.forVotes / 1000000).toFixed(1)}M</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <span className="text-slate-500">{(proposal.againstVotes / 1000000).toFixed(1)}M</span>
                        <span className="text-red-400">Against</span>
                    </div>
                </div>
                <div className="h-2.5 w-full bg-slate-800 rounded-full overflow-hidden flex">
                    <div className="h-full bg-green-500" style={{ width: `${forPercent}%` }} />
                    <div className="h-full bg-red-500" style={{ width: `${againstPercent}%` }} />
                </div>
            </div>

            {/* AI Insight Box (Conditional) */}
            {aiData && (
                <div className="mb-6 p-4 bg-indigo-600/5 rounded-2xl border border-indigo-500/10 animate-in fade-in slide-in-from-top-4">
                    <div className="flex items-center space-x-2 mb-2">
                        <span className="text-lg">🤖</span>
                        <h4 className="text-sm font-bold text-indigo-300 uppercase tracking-wider">Gemini Analysis</h4>
                    </div>
                    <p className="text-sm text-slate-400 mb-3">{aiData.summary}</p>
                    <div className="flex flex-wrap gap-2">
                        {aiData.risks.map((risk: string, i: number) => (
                            <span key={i} className="px-2 py-1 bg-red-500/10 text-red-400 text-[10px] font-bold rounded-lg">
                                ⚠️ {risk}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <div className="flex items-center space-x-4">
                    <div className="flex -space-x-2">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="w-6 h-6 rounded-lg bg-slate-700 border border-[#0b0f1a] flex items-center justify-center text-[10px]">
                                {i}
                            </div>
                        ))}
                        <div className="w-6 h-6 rounded-lg bg-slate-800 border border-[#0b0f1a] flex items-center justify-center text-[10px] text-slate-500">
                            +42
                        </div>
                    </div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase">Recent Voters</span>
                </div>
                <button className="px-4 py-2 text-xs font-bold text-slate-300 hover:text-white transition-colors">
                    View Details →
                </button>
            </div>
        </div>
    );
};

export default ProposalCard;
