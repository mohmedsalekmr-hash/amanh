import { Transaction, TransactionStatus, TransactionType, UserProfile, UserRole } from './types';

export const MOCK_CUSTOMER: UserProfile = {
  id: 'cust_001',
  name: 'Ahmed Ali',
  role: UserRole.CUSTOMER,
  phone: '+966 55 123 4567',
  balance: 450,
  limit: 2000
};

export const MOCK_SHOP: UserProfile = {
  id: 'shop_001',
  name: 'Al-Baraka Market',
  role: UserRole.SHOP_OWNER,
  phone: '+966 50 987 6543'
};

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx_1',
    shopName: 'Al-Baraka Market',
    customerName: 'Ahmed Ali',
    amount: 150,
    date: new Date(Date.now() - 86400000 * 2).toISOString(), // 2 days ago
    status: TransactionStatus.COMPLETED,
    type: TransactionType.BORROW
  },
  {
    id: 'tx_2',
    shopName: 'Al-Baraka Market',
    customerName: 'Ahmed Ali',
    amount: 300,
    date: new Date(Date.now() - 86400000 * 5).toISOString(), // 5 days ago
    status: TransactionStatus.COMPLETED,
    type: TransactionType.BORROW
  }
];