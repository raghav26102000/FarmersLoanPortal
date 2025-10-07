import React, { useState } from 'react';
import { Bell, Phone, User, ChevronDown, ChevronLeft } from 'lucide-react';

export default function SingleContract() {
  const [contractType, setContractType] = useState('');
  const [borrowerName, setBorrowerName] = useState('');
  const [uid, setUid] = useState('');
  const [bankName, setBankName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [ifscCode, setIfscCode] = useState('');
  const [commodity, setCommodity] = useState('');
  const [quantity, setQuantity] = useState('');
  const [loanAmount, setLoanAmount] = useState('');
  const [tenure, setTenure] = useState('');
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [activeTab, setActiveTab] = useState('single');

  const handleSubmit = () => {
    console.log('Form submitted');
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
        {/* Back Button and Title */}
        <div className="flex items-center gap-3 mb-6">
          <button className="p-1 hover:bg-gray-100 rounded">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-3xl font-bold text-gray-900">Contract Initiation</h1>
        </div>

        {/* Tab Buttons */}
        <div className="flex gap-3 mb-6">
          <button
            onClick={() => setActiveTab('single')}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
              activeTab === 'single'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-blue-600 border-2 border-blue-600'
            }`}
          >
            Single Contract
          </button>
          <button
            onClick={() => setActiveTab('multiple')}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
              activeTab === 'multiple'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-blue-600 border-2 border-blue-600'
            }`}
          >
            Multiple Contracts
          </button>
        </div>

        {/* Form */}
        <div className="max-w-3xl">
          {/* Contract Type */}
          <div className="mb-6">
            <select
              value={contractType}
              onChange={(e) => setContractType(e.target.value)}
              className="w-56 px-4 py-3 border border-gray-300 rounded-lg text-sm text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Contract Type</option>
              <option value="type1">Type 1</option>
              <option value="type2">Type 2</option>
            </select>
          </div>

          {/* Borrower Details */}
          <div className="mb-6">
            <h2 className="text-base font-bold text-gray-900 mb-4">Borrower Details</h2>
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Name of Borrower"
                value={borrowerName}
                onChange={(e) => setBorrowerName(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="UID / Customer ID"
                value={uid}
                onChange={(e) => setUid(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Bank Details */}
          <div className="mb-6">
            <h2 className="text-base font-bold text-gray-900 mb-4">Bank Details</h2>
            <div className="grid grid-cols-3 gap-4">
              <select
                value={bankName}
                onChange={(e) => setBankName(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg text-sm text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Bank Name (Borrower)</option>
                <option value="hdfc">HDFC Bank</option>
                <option value="icici">ICICI Bank</option>
              </select>
              <input
                type="text"
                placeholder="Account Number (Borrower)"
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="IFSC Code (Borrower)"
                value={ifscCode}
                onChange={(e) => setIfscCode(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Other Details */}
          <div className="mb-6">
            <h2 className="text-base font-bold text-gray-900 mb-4">Other Details</h2>
            <div className="grid grid-cols-2 gap-4">
              <select
                value={commodity}
                onChange={(e) => setCommodity(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg text-sm text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Commodity Supplied</option>
                <option value="milk">Milk</option>
                <option value="grain">Grain</option>
              </select>
              <input
                type="text"
                placeholder="Quantum of Produce Supplied"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Loan Details */}
          <div className="mb-6">
            <h2 className="text-base font-bold text-gray-900 mb-4">Loan Details</h2>
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Recommended Loan Amount"
                value={loanAmount}
                onChange={(e) => setLoanAmount(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <select
                value={tenure}
                onChange={(e) => setTenure(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg text-sm text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Tenure</option>
                <option value="3">3 months</option>
                <option value="6">6 months</option>
                <option value="12">12 months</option>
              </select>
            </div>
          </div>

          {/* Terms and Conditions */}
          <div className="mb-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={agreedToTerms}
                onChange={(e) => setAgreedToTerms(e.target.checked)}
                className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700">
                I agree to the <a href="#" className="text-blue-600 hover:underline">Terms & Conditions</a>
              </span>
            </label>
          </div>

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            disabled={!agreedToTerms}
            className={`px-8 py-3 rounded-lg text-sm font-medium transition-colors ${
              agreedToTerms
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-blue-300 text-white cursor-not-allowed'
            }`}
          >
            Submit
          </button>
        </div>
      </main>
    </div>
  );
}