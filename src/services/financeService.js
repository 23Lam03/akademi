import { storage } from '../utils/storage';
import { generateId } from '../utils/helpers';

export const getTransactions = () => storage.get('transactions') || [];
export const addTransaction = (data) => {
  const transactions = getTransactions();
  const newTx = { ...data, id: generateId(), date: new Date().toISOString() };
  transactions.unshift(newTx);
  storage.set('transactions', transactions);
  return newTx;
};
export const getBalance = () => {
  const txs = getTransactions();
  return txs.reduce((acc, tx) => acc + (tx.type === 'income' ? tx.amount : -tx.amount), 0);
};
