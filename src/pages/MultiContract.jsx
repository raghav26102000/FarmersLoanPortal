import React, { useState } from 'react';
import { Bell, Phone, User, ChevronDown, ChevronLeft, Trash2, Upload } from 'lucide-react';

export default function MultiContract() {
  const [activeTab, setActiveTab] = useState('multiple');
  const [uploadedFile, setUploadedFile] = useState(null);
  const [agreedToTerms, setAgreedToTerms] = useState(true);
  const [activePreviewTab, setActivePreviewTab] = useState('associated');

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadedFile({
        name: file.name,
        size: (file.size / 1024).toFixed(0) + ' kb'
      });
    }
  };

  const removeFile = () => {
    setUploadedFile(null);
  };

  const handleSubmit = () => {
    console.log('Form submitted');
  };

  const borrowersData = [
    { sr: 1, farmerName: 'Madha Shree', associatedBorrower: 'Shridhar Madhav', bank: 'HDFC Bank', accountNumber: '7893456202012', ifscCode: 'HDFC0001', amount: '₹2,00,000' },
    { sr: 2, farmerName: 'Madha Shree', associatedBorrower: 'Shridhar Madhav', bank: 'HDFC Bank', accountNumber: '7893456202012', ifscCode: 'HDFC0001', amount: '₹2,00,000' },
    { sr: 3, farmerName: 'Madha Shree', associatedBorrower: 'Shridhar Madhav', bank: 'HDFC Bank', accountNumber: '7893456202012', ifscCode: 'HDFC0001', amount: '₹2,00,000' },
    { sr: 4, farmerName: 'Madha Shree', associatedBorrower: 'Shridhar Madhav', bank: 'HDFC Bank', accountNumber: '7893456202012', ifscCode: 'HDFC0001', amount: '₹2,00,000' },
    { sr: 5, farmerName: 'Madha Shree', associatedBorrower: 'Shridhar Madhav', bank: 'HDFC Bank', accountNumber: '7893456202012', ifscCode: 'HDFC0001', amount: '₹2,00,000' },
    { sr: 6, farmerName: 'Madha Shree', associatedBorrower: 'Shridhar Madhav', bank: 'HDFC Bank', accountNumber: '7893456202012', ifscCode: 'HDFC0001', amount: '₹2,00,000' },
  ];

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

        {/* Upload File Section */}
        <div className="mb-6">
          <h2 className="text-base font-bold text-gray-900 mb-4">Upload File</h2>
          
          {uploadedFile ? (
            <div className="flex items-center justify-between w-64 px-4 py-3 bg-blue-50 border border-blue-200 rounded-lg">
              <span className="text-sm text-blue-600 font-medium">
                {uploadedFile.name} <span className="text-gray-500">({uploadedFile.size})</span>
              </span>
              <button onClick={removeFile} className="text-red-500 hover:text-red-700">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <label className="flex items-center justify-center w-64 px-4 py-3 border-2 border-dashed border-blue-300 rounded-lg cursor-pointer hover:border-blue-400 bg-blue-50">
              <span className="text-sm text-blue-600 font-medium mr-2">Upload</span>
              <Upload className="w-4 h-4 text-blue-600" />
              <input
                type="file"
                onChange={handleFileUpload}
                className="hidden"
                accept=".xls,.xlsx"
              />
            </label>
          )}
        </div>

        {/* File Preview */}
        {uploadedFile && (
          <div className="mb-6">
            <h2 className="text-base font-bold text-gray-900 mb-4">File Preview</h2>
            
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              {/* Preview Tabs */}
              <div className="border-b border-gray-200">
                <div className="flex">
                  <button
                    onClick={() => setActivePreviewTab('borrowers')}
                    className={`px-6 py-3 text-sm font-medium ${
                      activePreviewTab === 'borrowers'
                        ? 'text-gray-900 border-b-2 border-blue-600'
                        : 'text-gray-500'
                    }`}
                  >
                    Borrowers
                  </button>
                  <button
                    onClick={() => setActivePreviewTab('associated')}
                    className={`px-6 py-3 text-sm font-medium ${
                      activePreviewTab === 'associated'
                        ? 'text-gray-900 border-b-2 border-blue-600'
                        : 'text-gray-500'
                    }`}
                  >
                    Associated Farmers
                  </button>
                </div>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Sr</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Farmer Name</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Associated Borrower</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Bank</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Account Number</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">IFSC Code</th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Amount to be Credited</th>
                    </tr>
                  </thead>
                  <tbody>
                    {borrowersData.map((row) => (
                      <tr key={row.sr} className="border-b border-gray-100">
                        <td className="px-4 py-3 text-sm text-gray-900">{row.sr}</td>
                        <td className="px-4 py-3 text-sm text-gray-900">{row.farmerName}</td>
                        <td className="px-4 py-3 text-sm text-gray-900">{row.associatedBorrower}</td>
                        <td className="px-4 py-3 text-sm text-gray-900">{row.bank}</td>
                        <td className="px-4 py-3 text-sm text-gray-900">{row.accountNumber}</td>
                        <td className="px-4 py-3 text-sm text-gray-900">{row.ifscCode}</td>
                        <td className="px-4 py-3 text-sm text-gray-900">{row.amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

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
      </main>
    </div>
  );
}