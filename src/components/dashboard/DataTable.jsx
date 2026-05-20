import React, { useState, useMemo } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Eye, 
  Download,
  Filter, 
  Calendar,
  X,
  CreditCard,
  User,
  Activity,
  ArrowUpRight,
  ArrowDownLeft
} from 'lucide-react';
import Badge from '../common/Badge';
import SearchBar from '../common/SearchBar';
import Button from '../common/Button';

// Mock Transaction History Data
const initialTransactions = [
  { id: 'TX-83920', client: 'Acme Corp', date: '2026-05-18T14:32:00Z', amount: 1420.50, type: 'inbound', status: 'completed', category: 'Enterprise License', email: 'billing@acme.com', method: 'Wire Transfer' },
  { id: 'TX-83921', client: 'Stark Industries', date: '2026-05-17T09:15:00Z', amount: 8900.00, type: 'inbound', status: 'completed', category: 'Custom Deployment', email: 'pepper@stark.com', method: 'ACH Direct Debit' },
  { id: 'TX-83922', client: 'Wayne Enterprises', date: '2026-05-16T18:45:00Z', amount: -320.00, type: 'outbound', status: 'pending', category: 'Hardware Refund', email: 'bruce@wayne.corp', method: 'Credit Card' },
  { id: 'TX-83923', client: 'Cyberdyne Systems', date: '2026-05-15T11:20:00Z', amount: 450.00, type: 'inbound', status: 'completed', category: 'Standard SaaS', email: 'miles@cyberdyne.io', method: 'Stripe Credit' },
  { id: 'TX-83924', client: 'Oscorp Tech', date: '2026-05-14T16:50:00Z', amount: -1500.00, type: 'outbound', status: 'failed', category: 'API Usage Surcharge', email: 'norman@oscorp.com', method: 'PayPal Business' },
  { id: 'TX-83925', client: 'Tyrell Corporation', date: '2026-05-13T08:30:00Z', amount: 12500.00, type: 'inbound', status: 'completed', category: 'Cloud Infrastructure', email: 'eldon@tyrell.corp', method: 'Wire Transfer' },
  { id: 'TX-83926', client: 'Umbrella Co.', date: '2026-05-12T13:40:00Z', amount: 35.00, type: 'inbound', status: 'completed', category: 'Single User Add-on', email: 'albert@umbrella.com', method: 'Stripe Credit' },
  { id: 'TX-83927', client: 'Initech Solutions', date: '2026-05-11T10:10:00Z', amount: 720.00, type: 'inbound', status: 'pending', category: 'Professional Services', email: 'gibbons@initech.com', method: 'ACH Direct Debit' },
  { id: 'TX-83928', client: 'Hooli Inc.', date: '2026-05-10T17:05:00Z', amount: -50.00, type: 'outbound', status: 'completed', category: 'Domain Renewal', email: 'gavin@hooli.xyz', method: 'Credit Card' },
  { id: 'TX-83929', client: 'Soylent Green Co.', date: '2026-05-09T12:00:00Z', amount: -240.00, type: 'outbound', status: 'failed', category: 'Hardware Replacement', email: 'sol@soylent.org', method: 'Credit Card' },
  { id: 'TX-83930', client: 'Aperture Science', date: '2026-05-08T09:22:00Z', amount: 3100.00, type: 'inbound', status: 'completed', category: 'AI Computing Credits', email: 'cave@aperture.edu', method: 'Wire Transfer' },
  { id: 'TX-83931', client: 'Black Mesa Tech', date: '2026-05-07T14:48:00Z', amount: 180.00, type: 'inbound', status: 'completed', category: 'User Seat Expansion', email: 'eli@blackmesa.org', method: 'Stripe Credit' }
];

export default function DataTable() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedTx, setSelectedTx] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Filter logic
  const filteredTransactions = useMemo(() => {
    return initialTransactions.filter((tx) => {
      const matchesSearch = 
        tx.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tx.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tx.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tx.email.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || tx.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    });
  }, [searchTerm, statusFilter]);

  // Pagination logic
  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);
  const paginatedTransactions = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredTransactions.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredTransactions, currentPage]);

  const handlePageChange = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  const handleStatusChange = (status) => {
    setStatusFilter(status);
    setCurrentPage(1);
  };

  const formatCurrency = (amount) => {
    const isNegative = amount < 0;
    const absVal = Math.abs(amount).toLocaleString('en-US', {
      style: 'currency',
      currency: 'USD'
    });
    return isNegative ? `-$${absVal.substring(2)}` : `+$${absVal.substring(2)}`;
  };

  const formatDate = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatTime = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="bg-white border border-slate-200 rounded-figma-lg shadow-sm font-sans flex flex-col relative overflow-hidden">
      
      {/* Table Header / Action panel */}
      <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-50/50">
        
        {/* Search */}
        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Search by ID, client, or category..."
          className="w-full md:max-w-md"
        />

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 self-start md:self-auto overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider mr-2 hidden sm:inline-block">Filter:</span>
          {['all', 'completed', 'pending', 'failed'].map((status) => (
            <button
              key={status}
              onClick={() => handleStatusChange(status)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200 uppercase tracking-wider ${
                statusFilter === status
                  ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                  : 'bg-white border-slate-200 text-slate-500 hover:text-slate-800 hover:border-slate-300'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

      </div>

      {/* Grid Layout Container */}
      <div className="overflow-x-auto w-full">
        <table className="w-full min-w-[700px] border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50 text-slate-500 text-xs font-semibold uppercase tracking-wider">
              <th className="px-6 py-4">Transaction ID</th>
              <th className="px-6 py-4">Client</th>
              <th className="px-6 py-4">Product Category</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Amount</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {paginatedTransactions.length > 0 ? (
              paginatedTransactions.map((tx) => (
                <tr 
                  key={tx.id}
                  className="hover:bg-slate-50/50 transition-colors duration-150 group"
                >
                  {/* ID */}
                  <td className="px-6 py-4 font-mono font-semibold text-slate-900">
                    {tx.id}
                  </td>
                  
                  {/* Client & Email */}
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-semibold text-slate-900">{tx.client}</span>
                      <span className="text-xs text-slate-400">{tx.email}</span>
                    </div>
                  </td>

                  {/* Category */}
                  <td className="px-6 py-4 text-slate-500 font-medium">
                    {tx.category}
                  </td>

                  {/* Date */}
                  <td className="px-6 py-4 text-slate-500">
                    <div className="flex flex-col">
                      <span>{formatDate(tx.date)}</span>
                      <span className="text-xs text-slate-400">{formatTime(tx.date)}</span>
                    </div>
                  </td>

                  {/* Amount */}
                  <td className={`px-6 py-4 font-semibold ${tx.amount < 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
                    <div className="flex items-center gap-1">
                      {tx.amount < 0 ? <ArrowDownLeft className="w-3.5 h-3.5" /> : <ArrowUpRight className="w-3.5 h-3.5" />}
                      {formatCurrency(tx.amount)}
                    </div>
                  </td>

                  {/* Status Badge */}
                  <td className="px-6 py-4">
                    <Badge status={tx.status} />
                  </td>

                  {/* Action Buttons */}
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <Button
                        variant="secondary"
                        size="sm"
                        icon={Eye}
                        onClick={() => setSelectedTx(tx)}
                      >
                        Inspect
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center py-12">
                  <div className="flex flex-col items-center justify-center max-w-md mx-auto text-slate-400">
                    <Filter className="w-10 h-10 mb-3 text-slate-300" />
                    <h3 className="text-slate-900 font-bold font-heading mb-1 text-base">No operations found</h3>
                    <p className="text-sm">We couldn't find any transaction matching your filter query. Try updating your filters or searching another keyword.</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      {totalPages > 1 && (
        <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between bg-slate-50/50">
          <span className="text-xs text-slate-500 font-medium">
            Showing <strong className="text-slate-800">{(currentPage - 1) * itemsPerPage + 1}</strong> to <strong className="text-slate-800">{Math.min(currentPage * itemsPerPage, filteredTransactions.length)}</strong> of <strong className="text-slate-800">{filteredTransactions.length}</strong> transactions
          </span>

          <div className="flex items-center space-x-1">
            <Button
              variant="outline"
              size="sm"
              icon={ChevronLeft}
              disabled={currentPage === 1}
              onClick={() => handlePageChange(currentPage - 1)}
            />
            
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={`w-7 h-7 flex items-center justify-center rounded-figma-md text-xs font-bold border transition-colors ${
                  currentPage === page
                    ? 'bg-brand-500 border-brand-500 text-white shadow-sm'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                {page}
              </button>
            ))}

            <Button
              variant="outline"
              size="sm"
              icon={ChevronRight}
              disabled={currentPage === totalPages}
              onClick={() => handlePageChange(currentPage + 1)}
            />
          </div>
        </div>
      )}

      {/* Slide-out Operations Details Drawer */}
      {selectedTx && (
        <>
          {/* Backdrop */}
          <div 
            onClick={() => setSelectedTx(null)}
            className="fixed inset-0 z-40 bg-slate-950/20 backdrop-blur-xs transition-opacity duration-300"
          />

          {/* Drawer Panel */}
          <div className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-white border-l border-slate-200 shadow-2xl flex flex-col font-sans transform transition-transform duration-300 translate-x-0">
            {/* Drawer Header */}
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div className="text-left">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Inspection Panel</span>
                <h3 className="text-lg font-bold text-slate-900 font-heading tracking-tight">{selectedTx.id}</h3>
              </div>
              <button 
                onClick={() => setSelectedTx(null)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 text-left">
              {/* Giant status summary */}
              <div className="p-5 bg-slate-50 rounded-figma-lg border border-slate-100 flex flex-col items-center justify-center text-center">
                <div className={`p-3 rounded-full mb-3 ${selectedTx.amount < 0 ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-600'}`}>
                  {selectedTx.amount < 0 ? <ArrowDownLeft className="w-6 h-6" /> : <ArrowUpRight className="w-6 h-6" />}
                </div>
                <span className="text-3xl font-extrabold text-slate-900 tracking-tight font-heading">
                  {formatCurrency(selectedTx.amount)}
                </span>
                <span className="text-xs text-slate-400 mt-1 font-medium">{selectedTx.category}</span>
                <div className="mt-3">
                  <Badge status={selectedTx.status} />
                </div>
              </div>

              {/* Client Profile details */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Client & Account</h4>
                <div className="flex items-start space-x-3 p-3 border border-slate-100 rounded-figma-md">
                  <div className="p-2 bg-slate-50 border border-slate-100 rounded-figma-md text-slate-500">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800">{selectedTx.client}</p>
                    <p className="text-xs text-slate-500">{selectedTx.email}</p>
                  </div>
                </div>
              </div>

              {/* Transaction Properties */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Payment Metadata</h4>
                <div className="bg-slate-50 rounded-figma-lg border border-slate-100 divide-y divide-slate-100 text-sm">
                  <div className="flex justify-between items-center p-3">
                    <span className="text-slate-400 font-medium">Gateway Provider</span>
                    <span className="font-semibold text-slate-800 flex items-center gap-1.5">
                      <CreditCard className="w-4 h-4 text-slate-400" />
                      {selectedTx.method}
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-3">
                    <span className="text-slate-400 font-medium">Timestamp</span>
                    <span className="font-semibold text-slate-800">
                      {formatDate(selectedTx.date)} at {formatTime(selectedTx.date)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-3">
                    <span className="text-slate-400 font-medium">Direction</span>
                    <span className={`font-semibold capitalize ${selectedTx.type === 'inbound' ? 'text-emerald-700' : 'text-slate-700'}`}>
                      {selectedTx.type} Flow
                    </span>
                  </div>
                </div>
              </div>

              {/* Activity Audit log timeline */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">System Timeline Log</h4>
                <div className="relative pl-6 space-y-4 border-l border-slate-150">
                  <div className="relative">
                    <span className="absolute -left-[31px] top-0.5 w-4.5 h-4.5 rounded-full bg-emerald-500 border-4 border-white"></span>
                    <p className="text-xs font-bold text-slate-900">Activity finalized</p>
                    <p className="text-xs text-slate-400 mt-0.5">{formatDate(selectedTx.date)} - {formatTime(selectedTx.date)}</p>
                  </div>
                  <div className="relative">
                    <span className={`absolute -left-[31px] top-0.5 w-4.5 h-4.5 rounded-full border-4 border-white ${selectedTx.status === 'failed' ? 'bg-rose-500' : selectedTx.status === 'pending' ? 'bg-amber-400' : 'bg-brand-500'}`}></span>
                    <p className="text-xs font-bold text-slate-700">Payment settled and captured</p>
                    <p className="text-xs text-slate-400 mt-0.5">Automated settlement job completed</p>
                  </div>
                  <div className="relative">
                    <span className="absolute -left-[31px] top-0.5 w-4.5 h-4.5 rounded-full bg-slate-300 border-4 border-white"></span>
                    <p className="text-xs font-medium text-slate-500">Invoice document created</p>
                    <p className="text-xs text-slate-400 mt-0.5">PDF compiled automatically</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Drawer Actions */}
            <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-stretch gap-2.5">
              <Button
                variant="outline"
                size="md"
                icon={Download}
                className="flex-1"
                onClick={() => alert(`Downloading Receipt for ${selectedTx.id}...`)}
              >
                Receipt PDF
              </Button>
              <Button
                variant="primary"
                size="md"
                icon={Activity}
                className="flex-1"
                onClick={() => alert(`Opening Advanced Gateway logs for ID: ${selectedTx.id}...`)}
              >
                Audit Log
              </Button>
            </div>
          </div>
        </>
      )}

    </div>
  );
}
