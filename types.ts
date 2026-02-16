export enum UserRole {
  CUSTOMER = 'CUSTOMER',
  SHOP_OWNER = 'SHOP_OWNER'
}

export enum TransactionStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  REJECTED = 'REJECTED',
  PAID = 'PAID'
}

export enum TransactionType {
  BORROW = 'BORROW',
  PAYMENT = 'PAYMENT'
}

export interface Transaction {
  id: string;
  shopName: string;
  customerName: string;
  amount: number;
  date: string;
  status: TransactionStatus;
  type: TransactionType;
}

export interface UserProfile {
  id: string;
  name: string;
  role: UserRole;
  phone: string;
  balance?: number; // Current debt
  limit?: number;   // Monthly limit
}

// Shared mock data state interface
export interface AppState {
  currentUser: UserProfile | null;
  transactions: Transaction[];
  notifications: number; // Count of pending requests
}