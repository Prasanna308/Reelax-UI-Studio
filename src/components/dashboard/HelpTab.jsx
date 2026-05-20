import React, { useState } from 'react';
import { HelpCircle, Search, FileText, MessageSquare, ShieldCheck, ArrowRight } from 'lucide-react';

export default function HelpTab() {
  const [searchQuery, setSearchQuery] = useState('');
  
  const faqs = [
    { q: 'How do I generate an API Client Secret?', a: 'Navigate to the System Settings panel from the sidebar, scroll to "API Key Management", and click the "Regenerate" button.' },
    { q: 'What is the default latency metric threshold?', a: 'The default response latency warning threshold is set to 150ms. You can configure this strictness in settings.' },
    { q: 'Does data sync occur in real-time?', a: 'Yes. The engine syncs metrics every 30 seconds by default. This refresh rate is fully adjustable in settings.' },
    { q: 'Can I add multiple user seats?', a: 'Under the Starter plan, you have 5 active workspace seats. Please contact billing support to add enterprise seats.' }
  ];

  const filteredFaqs = faqs.filter(faq => 
    faq.q.toLowerCase().includes(searchQuery.toLowerCase()) || 
    faq.a.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-4xl mx-auto font-sans pb-10">
      
      {/* Search Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-figma-lg p-8 text-white relative overflow-hidden text-left">
        <div className="absolute -top-12 -right-12 w-40 h-40 bg-brand-500 rounded-full blur-3xl opacity-20 pointer-events-none"></div>
        <div className="relative z-10 max-w-xl">
          <h2 className="text-xl font-bold font-heading mb-2">How can we support you today?</h2>
          <p className="text-xs text-slate-400 mb-6 leading-relaxed">
            Search our extensive developer docs, explore product FAQs, or directly open a high-priority SLA support ticket with our dev team.
          </p>
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input 
              type="text"
              placeholder="Search features, error codes, sync settings..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-sm pl-10 pr-4 py-3 bg-slate-800/80 border border-slate-700 hover:border-slate-600 focus:border-brand-500 rounded-figma-md text-white placeholder-slate-500 focus:outline-none transition-all"
            />
          </div>
        </div>
      </div>

      {/* Grid Quick Options */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-left">
        <div className="bg-white border border-slate-200 rounded-figma-lg p-5 shadow-sm flex flex-col justify-between hover:border-brand-200 transition-colors group">
          <div>
            <FileText className="w-6 h-6 text-brand-500 mb-3" />
            <h4 className="text-sm font-bold text-slate-800 mb-1">Developer Documentation</h4>
            <p className="text-xxs text-slate-400 leading-relaxed">Explore full REST APIs, webhooks payloads, schema types, and client SDKs.</p>
          </div>
          <button className="flex items-center gap-1.5 text-xs font-semibold text-brand-500 mt-4 group-hover:text-brand-600 transition-colors">
            Read Docs <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        <div className="bg-white border border-slate-200 rounded-figma-lg p-5 shadow-sm flex flex-col justify-between hover:border-brand-200 transition-colors group">
          <div>
            <MessageSquare className="w-6 h-6 text-emerald-500 mb-3" />
            <h4 className="text-sm font-bold text-slate-800 mb-1">Interactive Community</h4>
            <p className="text-xxs text-slate-400 leading-relaxed">Join active developers discussing data pipeline structures, integrations, and tips.</p>
          </div>
          <button className="flex items-center gap-1.5 text-xs font-semibold text-emerald-500 mt-4 group-hover:text-emerald-600 transition-colors">
            Join Chat <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>

        <div className="bg-white border border-slate-200 rounded-figma-lg p-5 shadow-sm flex flex-col justify-between hover:border-brand-200 transition-colors group">
          <div>
            <ShieldCheck className="w-6 h-6 text-indigo-500 mb-3" />
            <h4 className="text-sm font-bold text-slate-800 mb-1">System Status Dashboard</h4>
            <p className="text-xxs text-slate-400 leading-relaxed">Verify operational status of our query engines, redundancy levels, and nodes.</p>
          </div>
          <button className="flex items-center gap-1.5 text-xs font-semibold text-indigo-500 mt-4 group-hover:text-indigo-600 transition-colors">
            View Status <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>

      {/* Frequently Asked Questions */}
      <div className="bg-white border border-slate-200 rounded-figma-lg p-6 shadow-sm text-left">
        <h3 className="text-base font-bold text-slate-900 font-heading mb-4 flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-brand-500" />
          Frequently Asked Questions
        </h3>
        
        {filteredFaqs.length > 0 ? (
          <div className="space-y-4 divide-y divide-slate-100">
            {filteredFaqs.map((faq, idx) => (
              <div key={idx} className={`${idx > 0 ? 'pt-4' : ''} space-y-1.5`}>
                <h4 className="text-xs font-bold text-slate-800 flex items-start gap-1.5">
                  <span className="text-brand-500 font-extrabold font-sans">Q:</span>
                  {faq.q}
                </h4>
                <p className="text-xxs text-slate-500 pl-4 leading-relaxed font-sans">{faq.a}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-slate-400 text-xs">
            No FAQs found matching "{searchQuery}"
          </div>
        )}
      </div>

    </div>
  );
}
