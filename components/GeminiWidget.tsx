
import React, { useState, useEffect } from 'react';
import { getAIPrediction } from '../geminiService';
import { GovernanceMetric, Proposal } from '../types';

interface GeminiWidgetProps {
    metrics: GovernanceMetric[];
    proposals: Proposal[];
}

const GeminiWidget: React.FC<GeminiWidgetProps> = ({ metrics, proposals }) => {
    const [prediction, setPrediction] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const runPrediction = async () => {
        setLoading(true);
        const result = await getAIPrediction(metrics.slice(-3));
        setPrediction(result);
        setLoading(false);
    };

    return (
        <div className="glass p-6 rounded-3xl bg-gradient-to-br from-indigo-900/40 to-transparent border border-indigo-500/20">
            <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/40 ring-4 ring-indigo-500/20">
                    <span className="text-xl">⚡</span>
                </div>
                <div>
                    <h3 className="text-lg font-bold">DAO Intelligence</h3>
                    <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest">Powered by Gemini 3</p>
                </div>
            </div>

            {!prediction ? (
                <div className="space-y-4">
                    <p className="text-sm text-slate-400 leading-relaxed">
                        Analyze historical data to predict governance trends and identify potential voting patterns.
                    </p>
                    <button 
                        onClick={runPrediction}
                        disabled={loading}
                        className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl text-sm font-bold transition-all flex items-center justify-center space-x-2"
                    >
                        <span>{loading ? 'Processing...' : 'Generate Forecast'}</span>
                        {!loading && <span>✨</span>}
                    </button>
                </div>
            ) : (
                <div className="animate-in fade-in zoom-in-95 duration-500">
                    <div className="p-4 bg-white/5 rounded-2xl border border-white/5 mb-4">
                        <p className="text-sm text-slate-300 leading-relaxed">
                            {prediction}
                        </p>
                    </div>
                    <button 
                        onClick={() => setPrediction(null)}
                        className="text-xs font-bold text-slate-500 hover:text-slate-300"
                    >
                        ← Back to Intelligence Hub
                    </button>
                </div>
            )}
        </div>
    );
};

export default GeminiWidget;
