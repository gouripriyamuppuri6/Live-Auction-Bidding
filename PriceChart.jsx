import React from 'react';
import { 
    LineChart, 
    Line, 
    XAxis, 
    YAxis, 
    CartesianGrid, 
    Tooltip, 
    ResponsiveContainer,
    Area,
    ComposedChart
} from 'recharts';

const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
        const data = payload[0].payload;
        return (
            <div className="bg-slate-900/95 backdrop-blur-md border border-slate-700/80 p-3 rounded-lg shadow-xl">
                <p className="text-[10px] text-slate-400 uppercase font-semibold tracking-wider mb-1">
                    {data.time === 'Start' ? 'Initial Setup' : 'Live Bid'}
                </p>
                <p className="text-sm font-bold text-white mb-0.5">
                    Bidder: <span className="text-cyan-400">{data.bidder}</span>
                </p>
                <p className="text-lg font-black text-primaryAccent">
                    ₹{parseFloat(data.amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </p>
                {data.time !== 'Start' && (
                    <p className="text-[10px] text-slate-500 font-mono mt-1">
                        {new Date(data.time).toLocaleString()}
                    </p>
                )}
            </div>
        );
    }
    return null;
};

const PriceChart = ({ chartData }) => {
    if (!chartData || chartData.length === 0) {
        return (
            <div className="h-64 flex items-center justify-center bg-slate-900/30 border border-slate-800 rounded-xl">
                <span className="text-slate-500 text-sm font-medium">No bid data available for rendering</span>
            </div>
        );
    }

    const formatXAxis = (tickItem) => {
        if (!tickItem || tickItem === 'Start') return 'Start';
        try {
            const date = new Date(tickItem);
            return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        } catch (e) {
            return tickItem;
        }
    };

    return (
        <div className="w-full h-72">
            <ResponsiveContainer width="100%" height="100%">
                <ComposedChart
                    data={chartData}
                    margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                    <defs>
                        <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.2}/>
                            <stop offset="95%" stopColor="#7c3aed" stopOpacity={0.0}/>
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                    <XAxis 
                        dataKey="time" 
                        tickFormatter={formatXAxis} 
                        stroke="#64748b" 
                        fontSize={10}
                        tickLine={false}
                        axisLine={false}
                        dy={10}
                    />
                    <YAxis 
                        stroke="#64748b" 
                        fontSize={10}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(val) => `₹${val}`}
                        dx={-5}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    
                    {/* Area under the line */}
                    <Area 
                        type="monotone" 
                        dataKey="amount" 
                        stroke="none" 
                        fillOpacity={1} 
                        fill="url(#colorAmount)" 
                    />
                    
                    {/* The Line */}
                    <Line 
                        type="monotone" 
                        dataKey="amount" 
                        stroke="#7c3aed" 
                        strokeWidth={3}
                        activeDot={{ r: 6, fill: '#06b6d4', stroke: '#0b0f19', strokeWidth: 2 }}
                        dot={{ r: 3, fill: '#7c3aed', stroke: '#0b0f19', strokeWidth: 1.5 }}
                    />
                </ComposedChart>
            </ResponsiveContainer>
        </div>
    );
};

export default PriceChart;
