import React, { useState } from 'react';
import { Bell, Phone, User, ChevronDown, FileText, CreditCard, Receipt, Download, DollarSign } from 'lucide-react';

export default function Dashboard() {
  const [selectedRows, setSelectedRows] = useState([]);

  const programs = [
    { id: 1, program: 'Dairy Farmers Programme', mode: 'AUTOPAY', borrowers: 20, contracts: 20, unutilized: '₹2,35,00,000', outstanding: '₹2,35,00,000', interest: '₹20,00,000' },
    { id: 2, program: 'Dairy Farmers Programme', mode: 'AUTOPAY', borrowers: 20, contracts: 20, unutilized: '₹2,35,00,000', outstanding: '₹2,35,00,000', interest: '₹20,00,000' },
    { id: 3, program: 'Dairy Farmers Programme', mode: 'MANUAL', borrowers: 20, contracts: 20, unutilized: '₹2,35,00,000', outstanding: '₹2,35,00,000', interest: '₹20,00,000' },
    { id: 4, program: 'Dairy Farmers Programme', mode: 'AUTOPAY', borrowers: 20, contracts: 20, unutilized: '₹2,35,00,000', outstanding: '₹2,35,00,000', interest: '₹20,00,000' },
    { id: 5, program: 'Dairy Farmers Programme', mode: 'MANUAL', borrowers: 20, contracts: 20, unutilized: '₹2,35,00,000', outstanding: '₹2,35,00,000', interest: '₹20,00,000' },
    { id: 6, program: 'Dairy Farmers Programme', mode: 'AUTOPAY', borrowers: 20, contracts: 20, unutilized: '₹2,35,00,000', outstanding: '₹2,35,00,000', interest: '₹20,00,000' },
    { id: 7, program: 'Dairy Farmers Programme', mode: 'MANUAL', borrowers: 20, contracts: 20, unutilized: '₹2,35,00,000', outstanding: '₹2,35,00,000', interest: '₹20,00,000' },
  ];

  const toggleRow = (id) => {
    setSelectedRows(prev => 
      prev.includes(id) ? prev.filter(rowId => rowId !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    if (selectedRows.length === programs.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(programs.map(p => p.id));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center">
              <div className="text-white font-bold text-xs">H+</div>
            </div>
            <span className="font-semibold text-sm">CORPORATE WEB PORTAL</span>
          </div>
          
          <div className="flex items-center gap-6">
            <button className="relative">
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button className="flex items-center gap-2 text-blue-600">
              <Phone className="w-4 h-4" />
              <span className="text-sm font-medium">Customer Care</span>
            </button>
            <button className="flex items-center gap-2">
              <User className="w-5 h-5 text-gray-600" />
              <span className="text-sm font-medium">Ravi Shinde</span>
              <ChevronDown className="w-4 h-4 text-gray-600" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-6 py-6">
        {/* Welcome Section */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Welcome, Ravi</h1>
          
          {/* Action Buttons */}
          <div className="flex gap-3 mb-8">
            <button className="px-4 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium flex items-center gap-2 hover:bg-gray-50">
              <FileText className="w-4 h-4" />
              Authorization Queue
            </button>
            <button className="px-4 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium flex items-center gap-2 hover:bg-gray-50">
              <CreditCard className="w-4 h-4" />
              Auto Debit
            </button>
            <button className="px-4 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium flex items-center gap-2 hover:bg-gray-50">
              <Receipt className="w-4 h-4" />
              Transaction Enquiry
            </button>
            <button className="px-4 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium flex items-center gap-2 hover:bg-gray-50">
              <Download className="w-4 h-4" />
              Download Reports
            </button>
            <button className="px-4 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium flex items-center gap-2 hover:bg-gray-50">
              <DollarSign className="w-4 h-4" />
              Disbursement
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>

          {/* Stats Cards */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-100 mb-8">
            <div className="grid grid-cols-3 divide-x divide-gray-200">
              {/* Overall Outstanding Dues */}
              <div className="p-6">
                <h3 className="text-xs font-bold text-gray-700 tracking-wide mb-6">OVERALL OUTSTANDING DUES</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <div className="text-xs text-gray-600 mb-2">Today</div>
                    <div className="text-2xl font-bold text-gray-900">₹10,00,000</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600 mb-2">Next 7 Days</div>
                    <div className="text-2xl font-bold text-gray-900">₹40,00,000</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600 mb-2">Next 30 Days</div>
                    <div className="text-2xl font-bold text-gray-900">₹80,00,000</div>
                  </div>
                </div>
              </div>

              {/* Allocation */}
              <div className="p-6">
                <h3 className="text-xs font-bold text-gray-700 tracking-wide mb-6">ALLOCATION</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-gray-600 mb-2">Overall Unutilized</div>
                    <div className="text-2xl font-bold text-gray-900">₹10,00,000</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600 mb-2">Limit Sanctioned</div>
                    <div className="text-2xl font-bold text-gray-900">₹40,00,000</div>
                  </div>
                </div>
              </div>

              {/* Total Count */}
              <div className="p-6">
                <h3 className="text-xs font-bold text-gray-700 tracking-wide mb-6">TOTAL COUNT</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-gray-600 mb-2">No. of Borrowers</div>
                    <div className="text-2xl font-bold text-gray-900">45</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-600 mb-2">No. of Live Contracts</div>
                    <div className="text-2xl font-bold text-gray-900">39</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-4 py-3 text-left">
                    <input 
                      type="checkbox" 
                      checked={selectedRows.length === programs.length}
                      onChange={toggleAll}
                      className="w-4 h-4 rounded border-gray-300"
                    />
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Sr</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Program</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Repayment Mode</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Borrowers</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Live Contracts</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Total Un-utilised</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Total Outstanding</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Monthly Interest Paymet</th>
                </tr>
              </thead>
              <tbody>
                {programs.map((program) => (
                  <tr key={program.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-4 py-4">
                      <input 
                        type="checkbox" 
                        checked={selectedRows.includes(program.id)}
                        onChange={() => toggleRow(program.id)}
                        className="w-4 h-4 rounded border-gray-300"
                      />
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-900">{program.id}</td>
                    <td className="px-4 py-4">
                      <a href="#" className="text-sm text-blue-600 hover:underline font-medium">
                        {program.program}
                      </a>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`inline-block px-3 py-1 text-xs font-semibold rounded ${
                        program.mode === 'AUTOPAY' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-gray-200 text-gray-700'
                      }`}>
                        {program.mode}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-900">{program.borrowers}</td>
                    <td className="px-4 py-4 text-sm text-gray-900">{program.contracts}</td>
                    <td className="px-4 py-4 text-sm text-gray-900">{program.unutilized}</td>
                    <td className="px-4 py-4 text-sm text-gray-900">{program.outstanding}</td>
                    <td className="px-4 py-4 text-sm text-gray-900">{program.interest}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}