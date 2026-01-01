
import React from 'react';

interface MetricProps {
    title: string;
    value: string;
    trend: string;
    icon: string;
}

const MetricCard: React.FC<MetricProps> = ({ title, value, trend, icon }) => {
    return (
        <div className="glass p-6 rounded-3xl border border-white/5 relative overflow-hidden group">
            <div className="absolute -right-4 -bottom-4 text-6xl opacity-[0.03] group-hover:opacity-[0.07] transition-opacity">
                {icon}
            </div>
            <div className="flex items-center justify-between mb-4">
                <span className="text-2xl">{icon}</span>
                <span className={`text-xs font-bold px-2 py-1 rounded-lg ${
                    trend.startsWith('+') ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'
                }`}>
                    {trend}
                </span>
            </div>
            <p className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-1">{title}</p>
            <p className="text-3xl font-black text-white">{value}</p>
        </div>
    );
};

export default MetricCard;
