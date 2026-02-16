import React, { useState } from 'react';
import { UserProfile, Transaction, TransactionStatus } from '../types';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { QrCode, History, CreditCard, LogOut, CheckCircle, XCircle, Clock, Store, ShieldCheck } from 'lucide-react';
import { TransactionList } from '../components/TransactionList';

interface CustomerDashboardProps {
  user: UserProfile;
  transactions: Transaction[];
  onLogout: () => void;
  onProcessRequest: (id: string, status: TransactionStatus) => void;
}

export const CustomerDashboard: React.FC<CustomerDashboardProps> = ({ 
  user, 
  transactions, 
  onLogout,
  onProcessRequest
}) => {
  const [showQR, setShowQR] = useState(false);
  
  const pendingTransactions = transactions.filter(t => t.status === TransactionStatus.PENDING && t.customerName === user.name);
  const historyTransactions = transactions.filter(t => t.status !== TransactionStatus.PENDING && t.customerName === user.name);
  
  const limit = user.limit || 2000;
  const balance = user.balance || 0;
  const remaining = limit - balance;
  const progressPercent = Math.min((balance / limit) * 100, 100);

  if (showQR) {
    return <QRCodeView user={user} onClose={() => setShowQR(false)} />;
  }

  return (
    <div className="flex-1 flex flex-col bg-slate-50 overflow-y-auto no-scrollbar pb-20">
      <Header 
        title="My Wallet" 
        rightAction={
          <button onClick={onLogout} className="text-slate-400 hover:text-slate-600">
            <LogOut size={20} />
          </button>
        } 
      />

      <div className="p-4 space-y-6">
        
        {/* Balance Card */}
        <Card className="bg-gradient-to-br from-slate-900 to-slate-800 text-white border-none relative overflow-hidden">
          <div className="absolute right-0 top-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
          
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-8">
              <div>
                <p className="text-slate-400 text-sm font-medium mb-1">Current Debt</p>
                <h2 className="text-4xl font-bold tracking-tight">{balance.toFixed(2)} <span className="text-lg font-normal text-slate-400">SAR</span></h2>
              </div>
              <div className="bg-white/10 p-2 rounded-lg backdrop-blur-sm">
                <CreditCard className="text-amanah-400" size={24} />
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-sm text-slate-300">
                <span>Remaining Limit</span>
                <span>{remaining.toFixed(2)} SAR</span>
              </div>
              
              <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-1000 ${progressPercent > 80 ? 'bg-red-500' : 'bg-amanah-400'}`} 
                  style={{ width: `${progressPercent}%` }}
                ></div>
              </div>

              <div className="flex justify-between text-xs text-slate-500 pt-1">
                <span>0 SAR</span>
                <span>Limit: {limit} SAR</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-4">
          <button 
            onClick={() => setShowQR(true)}
            className="flex flex-col items-center justify-center gap-3 p-6 bg-white rounded-3xl shadow-sm border border-slate-100 hover:border-amanah-200 transition-colors active:scale-95"
          >
            <div className="bg-amanah-50 text-amanah-600 p-4 rounded-full">
              <QrCode size={28} />
            </div>
            <span className="font-semibold text-slate-700">Show QR</span>
          </button>
          
          <button 
            className="flex flex-col items-center justify-center gap-3 p-6 bg-white rounded-3xl shadow-sm border border-slate-100 hover:border-amanah-200 transition-colors active:scale-95"
          >
             <div className="bg-blue-50 text-blue-600 p-4 rounded-full">
              <History size={28} />
            </div>
            <span className="font-semibold text-slate-700">History</span>
          </button>
        </div>

        {/* Pending Requests Section */}
        {pendingTransactions.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-800 px-1 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
              Pending Requests
            </h3>
            
            <div className="space-y-3">
              {pendingTransactions.map(tx => (
                <Card key={tx.id} className="border-orange-100 bg-orange-50/50">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-white p-2 rounded-xl shadow-sm text-orange-500">
                        <Store size={20} />
                      </div>
                      <div>
                        <p className="font-bold text-slate-800">{tx.shopName}</p>
                        <p className="text-xs text-slate-500 flex items-center gap-1">
                          <Clock size={12} /> {new Date(tx.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                       <span className="block text-xl font-bold text-slate-900">+{tx.amount}</span>
                       <span className="text-xs text-slate-500">SAR</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <Button 
                      variant="danger" 
                      size="sm" 
                      fullWidth 
                      onClick={() => onProcessRequest(tx.id, TransactionStatus.REJECTED)}
                    >
                      Refuse
                    </Button>
                    <Button 
                      variant="primary" 
                      size="sm" 
                      fullWidth
                      onClick={() => onProcessRequest(tx.id, TransactionStatus.COMPLETED)}
                    >
                      Accept
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Recent History */}
        <div className="space-y-4">
           <h3 className="text-lg font-bold text-slate-800 px-1">Recent Activity</h3>
           <TransactionList transactions={historyTransactions} />
        </div>

      </div>
    </div>
  );
};

// Sub-component for QR View

const QRCodeView = ({ user, onClose }: { user: UserProfile, onClose: () => void }) => (
  <div className="absolute inset-0 z-50 bg-amanah-600 flex flex-col items-center justify-center p-6 text-white">
    <button 
      onClick={onClose}
      className="absolute top-6 right-6 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
    >
      <XCircle size={32} />
    </button>
    
    <div className="text-center space-y-2 mb-10">
      <h2 className="text-3xl font-bold">My ID</h2>
      <p className="text-amanah-100">Scan this at the checkout</p>
    </div>

    <div className="bg-white p-8 rounded-3xl shadow-2xl transform transition-transform hover:scale-105 duration-300">
       {/* Mock QR */}
       <div className="w-64 h-64 bg-slate-900 rounded-xl flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 border-[20px] border-white"></div>
          <div className="absolute inset-0 grid grid-cols-5 grid-rows-5 gap-1 p-4 opacity-90">
             {Array.from({ length: 25 }).map((_, i) => (
               <div key={i} className={`bg-white rounded-sm ${Math.random() > 0.5 ? 'opacity-100' : 'opacity-0'}`}></div>
             ))}
          </div>
          {/* Logo Center */}
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="bg-white p-2 rounded-lg">
                <ShieldCheck size={32} className="text-amanah-600" />
             </div>
          </div>
       </div>
    </div>

    <div className="mt-10 flex items-center gap-4 bg-amanah-700/50 px-6 py-3 rounded-2xl backdrop-blur-sm border border-amanah-500/30">
      <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-amanah-700 font-bold text-xl">
        {user.name.charAt(0)}
      </div>
      <div className="text-left">
        <p className="font-bold text-lg">{user.name}</p>
        <p className="text-amanah-200 text-sm font-mono tracking-wider">{user.phone}</p>
      </div>
    </div>
  </div>
);