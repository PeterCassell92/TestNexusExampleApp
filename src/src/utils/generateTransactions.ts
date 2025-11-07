import { TransactionRecord } from '../types/Transaction';

/**
 * Generate spoofed transaction data for testing
 */
export function generateTransactions(): TransactionRecord[] {
  const transactions: TransactionRecord[] = [];
  const today = new Date();

  const merchants = [
    'Amazon', 'Walmart', 'Target', 'Starbucks', 'Shell Gas',
    'McDonald\'s', 'Apple Store', 'Best Buy', 'Netflix', 'Spotify',
    'Uber', 'Lyft', 'Whole Foods', 'CVS Pharmacy', 'Home Depot',
    'Costco', 'IKEA', 'Nike', 'Gap', 'Chipotle'
  ];

  const transactionTypes = [
    'Purchase', 'Refund', 'Transfer', 'Payment', 'Deposit'
  ];

  // Generate 60 transactions
  for (let i = 0; i < 60; i++) {
    const daysAgo = Math.floor(Math.random() * 90) + 1; // 1-90 days ago
    const transactionDate = new Date(today);
    transactionDate.setDate(transactionDate.getDate() - daysAgo);

    const merchant = merchants[Math.floor(Math.random() * merchants.length)];
    const transactionType = transactionTypes[Math.floor(Math.random() * transactionTypes.length)];
    const value = (Math.random() * 500 + 10).toFixed(2); // $10 - $510

    // First 2 transactions are pending, rest are completed
    const status = i < 2 ? 'Pending' : 'Completed';

    // Generate reference number
    const reference = `TXN-${String(60 - i).padStart(4, '0')}-${Math.random().toString(36).substring(2, 9).toUpperCase()}`;

    transactions.push({
      id: `txn-${i + 1}`,
      reference,
      value: parseFloat(value),
      date: transactionDate,
      status,
    });
  }

  // Sort by date descending (most recent first)
  return transactions.sort((a, b) => b.date.getTime() - a.date.getTime());
}
