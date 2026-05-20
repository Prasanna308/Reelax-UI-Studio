import React, { useState } from 'react';
import { 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight,
  Globe,
  Smartphone,
  Tablet,
  Laptop,
  HelpCircle
} from 'lucide-react';
import Button from '../common/Button';

export default function AnalyticsTab() {
  const [metricSelection, setMetricSelection] = useState('traffic');

  // Segments Data
  const segmentData = [
    { name: 'Wire Transfer Settlement', value: 45, color: '#0ea5e9', label: 'High volume enterprise contracts' },
    { name: 'ACH Direct Debit', value: 30, color: '#6366f1', label: 'Automated recurring billing cycles' },
    { name: 'Stripe Credit Integration', value: 15, color: '#10b981', label: 'Credit card checkout operations' },
    { name: 'PayPal Business Gateway', value: 10, color: '#64748b', label: 'Small volume international wires' }
  ];

  // System Core Metrics
  const coreStats = [
    { title: 'Inbound Gateway Speed', current: '94.2%', baseline: '92.0%', isIncrease: true },
    { title: 'Core Node CPU Load', current: '24.1%', baseline: '28.5%', isIncrease: false }, // Lower is positive
    { title: 'DB Thread Idle pool', current: '88.3%', baseline: '81.2%', isIncrease: true },
    { title: 'SaaS SLA Availability', current: '99.99%', baseline: '99.95%', isIncrease: true }
  ];

  // SVG Calculations for Donut Chart
  // Radius: 70, StrokeWidth: 22, Center: (100, 100)
  // Circumference: 2 * PI * r = 2 * 3.14159 * 70 = 439.82
  const r = 70;
  const c = 2 * Math.PI * r;
  
  let accumulatedPercent = 0;

  const donutSegments = segmentData.map((seg) => {
    const strokeDasharray = `${(seg.value * c) / 100} ${c}`;
    const strokeDashoffset = -((accumulatedPercent * c) / 100);
    accumulatedPercent += seg.value;
    return {
      ...seg,
      strokeDasharray,
      strokeDashoffset
    };
  });

  return (
    <div className="space-y-6 font-sans text-left">
      
      {/* Analytics Main panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Donut Chart visual display */}
        <div className="bg-white border border-slate-200 rounded-figma-lg p-6 shadow-sm flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Revenue Distribution</span>
            <h3 className="text-lg font-bold text-slate-900 font-heading tracking-tight mt-0.5">Gateway Payment Shares</h3>
            <p className="text-xs text-slate-400 font-sans mt-1">Breakdown of gross processed capital flows.</p>
          </div>

          {/* SVG Donut Layout */}
          <div className="flex items-center justify-center my-6 relative">
            <svg width="200" height="200" viewBox="0 0 200 200" className="-rotate-90">
              {/* Backing Ring */}
              <circle cx="100" cy="100" r={r} fill="transparent" stroke="#f1f5f9" strokeWidth="20" />
              {/* Colored Segments */}
              {donutSegments.map((seg, idx) => (
                <circle
                  key={idx}
                  cx="100"
                  cy="100"
                  r={r}
                  fill="transparent"
                  stroke={seg.color}
                  strokeWidth="20"
                  strokeDasharray={seg.strokeDasharray}
                  strokeDashoffset={seg.strokeDashoffset}
                  strokeLinecap="round"
                  className="transition-all duration-300 hover:stroke-[22px] cursor-pointer"
                />
              ))}
            </svg>
            
            {/* Center Label */}
            <div className="absolute flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-black text-slate-900 tracking-tight font-heading">100%</span>
              <span className="text-xxs font-bold text-slate-400 uppercase tracking-wider">Settled Flows</span>
            </div>
          </div>

          {/* Quick Legend Info */}
          <div className="space-y-2 border-t border-slate-100 pt-4">
            {segmentData.map((seg, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: seg.color }}></span>
                  <span className="font-semibold text-slate-700">{seg.name}</span>
                </div>
                <strong className="text-slate-900 font-bold">{seg.value}%</strong>
              </div>
            ))}
          </div>
        </div>

        {/* Advanced Progress Segment Performance */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-figma-lg p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <div className="text-left">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">SLA Benchmarks</span>
                <h3 className="text-lg font-bold text-slate-900 font-heading tracking-tight mt-0.5">SaaS Operation Metrics</h3>
              </div>
              <HelpCircle className="w-5 h-5 text-slate-400 cursor-pointer hover:text-slate-600 transition-colors" />
            </div>
            
            {/* Horizontal progress segments */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
              {segmentData.map((seg, idx) => (
                <div key={idx} className="p-4 border border-slate-100 rounded-figma-md hover:border-slate-200 transition-all duration-200 bg-slate-50/50">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-800">{seg.name}</span>
                    <span className="text-xs font-extrabold" style={{ color: seg.color }}>{seg.value}%</span>
                  </div>
                  <p className="text-xxs text-slate-400 mb-3">{seg.label}</p>
                  
                  {/* Progress backing */}
                  <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-1000 ease-out" 
                      style={{ 
                        width: `${seg.value}%`, 
                        backgroundColor: seg.color 
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-slate-100 pt-5 mt-6">
            <span className="text-xs text-slate-400">All data streams are encrypted and compliant with ISO/IEC 27001.</span>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => alert('Exporting Advanced CSV System report...')}
            >
              Export Report
            </Button>
          </div>
        </div>

      </div>

      {/* Core Node Statistics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {coreStats.map((stat, idx) => (
          <div key={idx} className="bg-white border border-slate-200 rounded-figma-lg p-5 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between">
            <span className="text-xs font-semibold text-slate-400">{stat.title}</span>
            <div className="flex items-end justify-between mt-3">
              <h3 className="text-xl font-extrabold text-slate-900 font-heading tracking-tight leading-none m-0">
                {stat.current}
              </h3>
              <div className={`flex items-center text-xxs font-bold px-2 py-0.5 rounded-full ${
                stat.isIncrease 
                  ? 'bg-emerald-50 text-emerald-700' 
                  : 'bg-rose-50 text-rose-700'
              }`}>
                {stat.isIncrease ? '+' : '-'}
                {stat.baseline} baseline
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
