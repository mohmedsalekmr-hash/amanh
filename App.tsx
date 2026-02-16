import React, { useState, useEffect } from 'react';
import { UserRole, Transaction, TransactionStatus, TransactionType } from './types';
import { MOCK_CUSTOMER, MOCK_SHOP, INITIAL_TRANSACTIONS } from './constants';
import { WelcomeScreen } from './screens/WelcomeScreen';
import { CustomerDashboard } from './screens/CustomerDashboard';
import { ShopDashboard } from './screens/ShopDashboard';
import { Toaster, toast } from 'react-hot-toast';

// Simple simulated "Backend" in memory
export default function App() {
  const [currentUser, setCurrentUser] = useState<UserRole | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  
  // Simulated "Global" pending requests
  // In a real app, this would be fetched from an API
  const pendingRequests = transactions.filter(t => t.status === TransactionStatus.PENDING);

  const handleLogin = (role: UserRole) => {
    setCurrentUser(role);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const createTransaction = (amount: number, type: TransactionType) => {
    const newTx: Transaction = {
      id: `tx_${Date.now()}`,
      shopName: MOCK_SHOP.name,
      customerName: MOCK_CUSTOMER.name,
      amount,
      date: new Date().toISOString(),
      status: TransactionStatus.PENDING, // Always starts as pending for borrowing
      type
    };
    setTransactions(prev => [newTx, ...prev]);
    toast.success('Request sent to customer!');
  };

  const updateTransactionStatus = (id: string, status: TransactionStatus) => {
    setTransactions(prev => prev.map(t => 
      t.id === id ? { ...t, status } : t
    ));
    
    if (status === TransactionStatus.COMPLETED) {
      toast.success('Transaction Confirmed');
    } else if (status === TransactionStatus.REJECTED) {
      toast.error('Transaction Rejected');
    }
  };

  // Calculate dynamic balance for the customer
  const currentBalance = transactions
    .filter(t => t.status === TransactionStatus.COMPLETED)
    .reduce((acc, curr) => {
      if (curr.type === TransactionType.BORROW) return acc + curr.amount;
      if (curr.type === TransactionType.PAYMENT) return acc - curr.amount;
      return acc;
    }, 0);

  // --- Render Logic ---

  return (
    <div className="min-h-screen bg-slate-50 flex justify-center items-start pt-0 md:pt-10 pb-0 md:pb-10 font-sans text-slate-800">
      <Toaster position="top-center" />
      
      {/* Mobile Frame Container */}
      <div className="w-full max-w-md bg-white md:rounded-[40px] md:shadow-2xl min-h-screen md:min-h-[850px] md:h-[850px] overflow-hidden relative flex flex-col border-slate-200 md:border-8">
        
        {!currentUser && (
          <WelcomeScreen onSelectRole={handleLogin} />
        )}

        {currentUser === UserRole.CUSTOMER && (
          <CustomerDashboard 
            user={{ ...MOCK_CUSTOMER, balance: currentBalance }}
            transactions={transactions}
            onLogout={handleLogout}
            onProcessRequest={updateTransactionStatus}
          />
        )}

        {currentUser === UserRole.SHOP_OWNER && (
          <ShopDashboard 
            user={MOCK_SHOP}
            transactions={transactions}
            onLogout={handleLogout}
            onCreateRequest={createTransaction}
          />
        )}

        {/* Home Indicator for aesthetic mobile feel */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1.5 bg-slate-200 rounded-full mb-2"></div>
      </div>
    </div>
  );
}