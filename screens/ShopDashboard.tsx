import React, { useState } from 'react';
import { UserProfile, Transaction, TransactionType } from '../types';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Scan, Plus, Users, LogOut, X } from 'lucide-react';
import { TransactionList } from '../components/TransactionList';
import { MOCK_CUSTOMER } from '../constants';

interface ShopDashboardProps {
  user: UserProfile;
  transactions: Transaction[];
  onLogout: () => void;
  onCreateRequest: (amount: number, type: TransactionType) => void;
}

export const ShopDashboard: React.FC<ShopDashboardProps> = ({ 
  user, 
  transactions, 
  onLogout,
  onCreateRequest
}) => {
  const [isScanning, setIsScanning] = useState(false);
  const [amount, setAmount] = useState<string>('');
  const [scannedCustomer, setScannedCustomer] = useState<UserProfile | null>(null);

  const handleScan = () => {
    // Simulate scanning delay
    setTimeout(() => {
      setScannedCustomer(MOCK_CUSTOMER); // Simulate finding "Ahmed Ali"
    }, 1500);
  };

  const handleSubmit = () => {
    if (!amount || isNaN(Number(amount))) return;
    onCreateRequest(Number(amount), TransactionType.BORROW);
    // Reset
    setIsScanning(false);
    setAmount('');
    setScannedCustomer(null);
  };

  if (isScanning) {
    return (
      <div className="flex-1 bg-slate-900 text-white relative flex flex-col">
        {/* Camera View Simulation */}
        <div className="absolute inset-0 z-0">
          <div className="w-full h-full bg-slate-800 flex items-center justify-center">
             <p className="text-slate-600">Camera Feed Active</p>
          </div>
        </div>

        {/* Overlay UI */}
        <div className="relative z-10 flex-1 flex flex-col p-6">
          <button 
            onClick={() => { setIsScanning(false); setScannedCustomer(null); }}
            className="self-start p-3 bg-black/40 rounded-full hover:bg-black/60 backdrop-blur-md transition-colors"
          >
            <X size={24} />
          </button>

          <div className="flex-1 flex flex-col items-center justify-center">
            {!scannedCustomer ? (
              <>
                 <div className="w-64 h-64 border-2 border-amanah-400 rounded-3xl relative animate-pulse flex items-center justify-center">
                    <div className="w-60 h-0.5 bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.8)] absolute animate-scan"></div>
                 </div>
                 <p className="mt-8 text-slate-300 font-medium">Align QR code within frame</p>
                 <Button onClick={handleScan} className="mt-8" variant="ghost">
                   Simulate Scan
                 </Button>
              </>
            ) : (
              <div className="w-full max-w-sm bg-white text-slate-900 rounded-3xl p-6 shadow-2xl animate-in slide-in-from-bottom duration-500">
                <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-100">
                  <div className="w-14 h-14 bg-amanah-100 rounded-full flex items-center justify-center text-amanah-700 font-bold text-2xl">
                    {scannedCustomer.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-xl">{scannedCustomer.name}</h3>
                    <p className="text-slate-500 text-sm">{scannedCustomer.phone}</p>
                  </div>
                  <div className="ml-auto">
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">Active</span>
                  </div>
                </div>

                <div className="space-y-2 mb-6">
                   <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Current Debt</span>
                      <span className="font-bold">{scannedCustomer.balance} SAR</span>
                   </div>
                   <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Monthly Limit</span>
                      <span className="font-bold">{scannedCustomer.limit} SAR</span>
                   </div>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-slate-700 mb-2">Transaction Amount</label>
                  <div className="relative">
                    <input 
                      type="number" 
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="0.00"
                      className="w-full text-3xl font-bold p-4 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-amanah-500 outline-none text-center placeholder-slate-300"
                      autoFocus
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">SAR</span>
                  </div>
                </div>

                {/* Quick Amounts */}
                <div className="flex gap-2 mb-6 overflow-x-auto no-scrollbar pb-2">
                   {[50, 100, 200, 500].map(val => (
                     <button 
                       key={val}
                       onClick={() => setAmount(val.toString())}
                       className="px-4 py-2 bg-slate-50 rounded-xl text-sm font-medium hover:bg-amanah-50 hover:text-amanah-600 transition-colors whitespace-nowrap"
                     >
                       +{val}
                     </button>
                   ))}
                </div>

                <Button fullWidth onClick={handleSubmit} disabled={!amount}>
                  Send Request
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-slate-50 overflow-y-auto no-scrollbar pb-20">
      <Header 
        title={user.name} 
        rightAction={
          <button onClick={onLogout} className="text-slate-400 hover:text-slate-600">
            <LogOut size={20} />
          </button>
        } 
      />

      <div className="p-4 space-y-6">
        
        {/* Main Action */}
        <button 
          onClick={() => setIsScanning(true)}
          className="w-full bg-amanah-600 hover:bg-amanah-700 active:bg-amanah-800 transition-all text-white p-8 rounded-[2rem] shadow-xl shadow-amanah-600/20 flex flex-col items-center gap-4 group"
        >
          <div className="bg-white/20 p-5 rounded-full backdrop-blur-sm group-hover:scale-110 transition-transform duration-300">
            <Scan size={40} />
          </div>
          <div>
            <h2 className="text-2xl font-bold">New Transaction</h2>
            <p className="text-amanah-100 opacity-90">Scan customer QR code</p>
          </div>
        </button>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
           <Card className="flex flex-col gap-2">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-xl w-fit">
                <Users size={20} />
              </div>
              <div>
                <span className="block text-2xl font-bold text-slate-800">124</span>
                <span className="text-xs text-slate-500">Active Customers</span>
              </div>
           </Card>
           <Card className="flex flex-col gap-2">
              <div className="p-2 bg-green-50 text-green-600 rounded-xl w-fit">
                <Plus size={20} />
              </div>
              <div>
                <span className="block text-2xl font-bold text-slate-800">8,450</span>
                <span className="text-xs text-slate-500">Total Credit (SAR)</span>
              </div>
           </Card>
        </div>

        {/* Recent Transactions */}
        <div>
           <h3 className="text-lg font-bold text-slate-800 px-1 mb-4">Today's Activity</h3>
           <TransactionList transactions={transactions} isShopView />
        </div>

      </div>
    </div>
  );
};