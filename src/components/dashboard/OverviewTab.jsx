import React, { useState } from 'react';
import { 
  DollarSign, 
  Users, 
  Clock, 
  Percent, 
  TrendingUp, 
  ArrowUpRight, 
  Sparkles,
  Zap,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import Card from './AnalyticsCard';
import Button from '../common/Button';

export default function OverviewTab({ onTabChange }) {
  const [timeframe, setTimeframe] = useState('month');

  // KPI Metrics Data
  const metrics = [
    { title: 'Total Revenue Value', value: '$84,204.50', change: 12.5, changeType: 'positive', icon: DollarSign },
    { title: 'Active Workspace Seats', value: '4,829 users', change: 8.2, changeType: 'positive', icon: Users },
    { title: 'API Sync Latency', value: '142.8 ms', change: 15.4, changeType: 'positive', icon: Clock }, // Lower is better
    { title: 'Customer Signups', value: '3.24%', change: 2.1, changeType: 'negative', icon: Percent }
  ];

  // SVG Chart Coordinates Calculation based on data
  // Using custom, responsive points for a stunning spline curve
  const chartData = {
    week: [
      { label: 'Mon', value: 30 }, { label: 'Tue', value: 45 }, { label: 'Wed', value: 35 }, 
      { label: 'Thu', value: 60 }, { label: 'Fri', value: 55 }, { label: 'Sat', value: 80 }, { label: 'Sun', value: 95 }
    ],
    month: [
      { label: 'Jan', value: 20 }, { label: 'Feb', value: 35 }, { label: 'Mar', value: 30 }, 
      { label: 'Apr', value: 55 }, { label: 'May', value: 45 }, { label: 'Jun', value: 70 }, 
      { label: 'Jul', value: 65 }, { label: 'Aug', value: 85 }, { label: 'Sep', value: 75 }, 
      { label: 'Oct', value: 90 }, { label: 'Nov', value: 80 }, { label: 'Dec', value: 95 }
    ]
  };

  const activePoints = timeframe === 'week' ? chartData.week : chartData.month;
  
  // Create beautiful SVG points path
  const width = 800;
  const height = 240;
  const paddingX = 40;
  const paddingY = 20;

  const points = activePoints.map((p, idx) => {
    const x = paddingX + (idx * (width - 2 * paddingX)) / (activePoints.length - 1);
    // Scale value (0 to 100) to height
    const y = height - paddingY - (p.value * (height - 2 * paddingY)) / 100;
    return { x, y, ...p };
  });

  // Spline Path Generation
  const pathD = points.reduce((acc, p, idx, arr) => {
    if (idx === 0) return `M ${p.x} ${p.y}`;
    // Draw smooth bezier curves
    const prev = arr[idx - 1];
    const cpX1 = prev.x + (p.x - prev.x) / 3;
    const cpY1 = prev.y;
    const cpX2 = prev.x + 2 * (p.x - prev.x) / 3;
    const cpY2 = p.y;
    return `${acc} C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${p.x} ${p.y}`;
  }, '');

  // Fill area path for beautiful gradient drop-shadow
  const areaD = `${pathD} L ${points[points.length - 1].x} ${height - paddingY} L ${points[0].x} ${height - paddingY} Z`;

  return (
    <div className="space-y-6 font-sans">
      
      {/* Visual Metric Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {metrics.map((m, idx) => (
          <Card
            key={idx}
            title={m.title}
            value={m.value}
            change={m.change}
            changeType={m.changeType}
            icon={m.icon}
          />
        ))}
      </div>

      {/* Main Grid: Visual Area Chart & Side Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Responsive Area Chart Card */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-figma-lg p-6 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-6">
            <div className="text-left">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Growth Performance</span>
              <h3 className="text-lg font-bold text-slate-900 font-heading tracking-tight mt-0.5">Earnings Revenue Stream</h3>
            </div>
            
            {/* Timeframe switch */}
            <div className="flex bg-slate-50 border border-slate-100 rounded-figma-md p-1">
              <button
                onClick={() => setTimeframe('week')}
                className={`px-3 py-1.5 rounded-figma-sm text-xs font-semibold transition-all duration-200 ${
                  timeframe === 'week'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                7 Days
              </button>
              <button
                onClick={() => setTimeframe('month')}
                className={`px-3 py-1.5 rounded-figma-sm text-xs font-semibold transition-all duration-200 ${
                  timeframe === 'month'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                12 Months
              </button>
            </div>
          </div>

          {/* Canvas SVG Area */}
          <div className="relative w-full h-[250px] overflow-hidden flex flex-col justify-end">
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-[220px]" fill="none">
              <defs>
                {/* Area Gradient */}
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="240" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#0ea5e9" stop-opacity="0.25" />
                  <stop offset="100%" stop-color="#0ea5e9" stop-opacity="0" />
                </linearGradient>
                {/* Curve Gradient */}
                <linearGradient id="lineGrad" x1="0" y1="0" x2="800" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stop-color="#3b82f6" />
                  <stop offset="50%" stop-color="#0ea5e9" />
                  <stop offset="100%" stop-color="#10b981" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              <line x1={paddingX} y1={paddingY} x2={width - paddingX} y2={paddingY} stroke="#f1f5f9" stroke-width="1.5" stroke-dasharray="3 3" />
              <line x1={paddingX} y1={height / 2} x2={width - paddingX} y2={height / 2} stroke="#f1f5f9" stroke-width="1.5" stroke-dasharray="3 3" />
              <line x1={paddingX} y1={height - paddingY} x2={width - paddingX} y2={height - paddingY} stroke="#e2e8f0" stroke-width="1.5" />

              {/* Gradient Area Fill */}
              <path d={areaD} fill="url(#chartGrad)" />

              {/* Spline Path line */}
              <path d={pathD} stroke="url(#lineGrad)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />

              {/* Interaction points */}
              {points.map((p, idx) => (
                <g key={idx} className="group/dot cursor-pointer">
                  {/* Outer halo */}
                  <circle cx={p.x} cy={p.y} r="8" className="fill-brand-500/20 opacity-0 group-hover/dot:opacity-100 transition-opacity duration-200" />
                  {/* Point core */}
                  <circle cx={p.x} cy={p.y} r="4" fill="#ffffff" stroke="#0ea5e9" stroke-width="2.5" />
                </g>
              ))}
            </svg>
            
            {/* Label axis */}
            <div className="flex justify-between px-10 text-xxs font-semibold text-slate-400 select-none pb-2">
              {activePoints.map((p, idx) => (
                <span key={idx} className="w-8 text-center">{p.label}</span>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-slate-100 pt-5 mt-5">
            <div className="flex items-center gap-2 text-xs text-emerald-600 font-semibold bg-emerald-50 px-2.5 py-1 rounded-full">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Earnings expanded +18.4% above benchmark.</span>
            </div>
            <Button
              variant="text"
              size="sm"
              icon={ChevronRight}
              className="text-brand-500 hover:text-brand-600"
              onClick={() => onTabChange('analytics')}
            >
              Examine Performance
            </Button>
          </div>
        </div>

        {/* High fidelity interactive side banner card */}
        <div className="bg-slate-900 border border-slate-800 rounded-figma-lg p-6 text-white shadow-sm flex flex-col justify-between relative overflow-hidden group">
          {/* Custom blur highlights */}
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-brand-500 rounded-full blur-3xl opacity-20 pointer-events-none group-hover:scale-150 transition-transform duration-500"></div>
          
          <div className="text-left space-y-4 relative z-10">
            <div className="inline-flex p-3 bg-slate-800 border border-slate-700 rounded-figma-lg text-brand-400">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div className="space-y-1.5">
              <h3 className="text-lg font-bold font-heading tracking-tight text-white">Smart Engine Active</h3>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">
                Our machine learning models identified three high-yield opportunities to optimize transaction flows and reduce Latency overheads.
              </p>
            </div>
          </div>

          <div className="space-y-3 mt-6 relative z-10 text-left">
            <div className="flex items-center space-x-3 p-3 bg-slate-800/50 rounded-figma-md border border-slate-800 hover:border-slate-700 transition-colors">
              <div className="p-1.5 bg-emerald-500/10 text-emerald-400 rounded-full">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-200">Gateway redundancy active</p>
                <p className="text-xxs text-slate-500 mt-0.5">SLA response: 99.997% uptime</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3 p-3 bg-slate-800/50 rounded-figma-md border border-slate-800 hover:border-slate-700 transition-colors">
              <div className="p-1.5 bg-amber-500/10 text-amber-400 rounded-full">
                <Zap className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-200">Cache compression auto-tuned</p>
                <p className="text-xxs text-slate-500 mt-0.5">Reduced response times by 32ms</p>
              </div>
            </div>
          </div>

          <Button
            variant="primary"
            size="md"
            className="w-full mt-6 bg-brand-500 text-white border-none shadow-lg shadow-brand-500/20 hover:bg-brand-600 hover:shadow-brand-500/30"
            onClick={() => onTabChange('history')}
          >
            Review Operations List
          </Button>
        </div>

      </div>

    </div>
  );
}
