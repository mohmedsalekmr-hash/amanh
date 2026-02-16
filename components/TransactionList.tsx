import React from 'react';
import { Transaction, TransactionStatus, TransactionType } from '../types';
import { ArrowDownLeft, ArrowUpRight, Clock, Check, X } from 'lucide-react';

interface TransactionListProps {
  transactions: Transaction[];
  isShopView?: boolean;
}

export const TransactionList: React.FC<TransactionListProps> = ({ transactions, isShopView = false }) => {
  if (transactions.length === 0) {
    return (
      <div className="text-center py-10 text-slate-400">
        No transactions yet.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {transactions.map(tx => (
        <div 
          key={tx.id} 
          className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className={`
              p-3 rounded-xl 
              ${tx.type === TransactionType.BORROW ? 'bg-amber-50 text-amber-600' : 'bg-green-50 text-green-600'}
            `}>
              {tx.type === TransactionType.BORROW ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
            </div>
            <div>
              <p className="font-bold text-slate-800 text-sm">
                {isShopView ? tx.customerName : tx.shopName}
              </p>
              <p className="text-xs text-slate-400">
                {new Date(tx.date).toLocaleDateString()} • {new Date(tx.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>

          <div className="text-right">
             <p className={`font-bold ${tx.type === TransactionType.BORROW ? 'text-slate-800' : 'text-green-600'}`}>
               {tx.type === TransactionType.BORROW ? '-' : '+'}{tx.amount} SAR
             </p>
             <div className="flex justify-end mt-1">
               {tx.status === TransactionStatus.COMPLETED && (
                 <span className="flex items-center gap-1 text-[10px] font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                   <Check size={10} /> CONFIRMED
                 </span>
               )}
               {tx.status === TransactionStatus.PENDING && (
                 <span className="flex items-center gap-1 text-[10px] font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded-full animate-pulse">
                   <Clock size={10} /> WAITING
                 </span>
               )}
               {tx.status === TransactionStatus.REJECTED && (
                 <span className="flex items-center gap-1 text-[10px] font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded-full">
                   <X size={10} /> REJECTED
                 </span>
               )}
             </div>
          </div>
        </div>
      ))}
    </div>
  );
};