import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { DepositModal } from '../components/DepositModal';
import { Toast } from '../components/Toast';
import { TransactionsTable } from '../components/TransactionsTable';
import { TransactionRecord } from '../types/Transaction';

interface BankDetails {
  bankName: string;
  accountNumber: string;
  sortCode: string;
  accountHolderName: string;
}

interface Account {
  id: string;
  name: string;
  balance: number;
}

export function AccountsPage() {
  const [sidebarExpanded, setSidebarExpanded] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState<string | null>(null);
  const [showDepositModal, setShowDepositModal] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [accounts, setAccounts] = useState<Account[]>([
    { id: 'current', name: 'Current Account', balance: 5230.50 },
    { id: 'savings', name: 'Savings Account', balance: 7219.50 },
  ]);
  const [transactions, setTransactions] = useState<TransactionRecord[]>([]);
  const navigate = useNavigate();

  const handleMenuClick = (path: string) => {
    navigate(path);
  };

  const handleAccountClick = (accountId: string) => {
    setSelectedAccount(accountId);
  };

  const generateTransactionReference = () => {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 9).toUpperCase();
    return `TXN-${timestamp}-${random}`;
  };

  const handleDeposit = (amount: number, bankDetails: BankDetails) => {
    if (!selectedAccount) return;

    // Create new transaction
    const newTransaction: TransactionRecord = {
      id: `txn-${Date.now()}`,
      reference: generateTransactionReference(),
      value: amount,
      date: new Date(),
      status: 'Pending',
    };

    // Add transaction to list
    setTransactions((prev) => [newTransaction, ...prev]);

    // Update account balance
    setAccounts((prev) =>
      prev.map((account) =>
        account.id === selectedAccount
          ? { ...account, balance: account.balance + amount }
          : account
      )
    );

    // Close modal and show toast
    setShowDepositModal(false);
    setToastMessage(`Deposit request successful! Transaction ${newTransaction.reference} is pending.`);
    setShowToast(true);
  };

  const selectedAccountData = accounts.find(acc => acc.id === selectedAccount);

  return (
    <div className="app-container">
      <Sidebar
        expanded={sidebarExpanded}
        onToggle={() => setSidebarExpanded(!sidebarExpanded)}
        onMenuClick={handleMenuClick}
      />
      <div className="main-content">
        <h1 data-testid="accounts-title">My Accounts</h1>

        <div style={{ marginTop: '30px' }}>
          <h2>Your Accounts</h2>
          {accounts.map((account) => (
            <div
              key={account.id}
              className="account-card"
              data-testid={`${account.id}-account-card`}
              onClick={() => handleAccountClick(account.id)}
            >
              <h3>{account.name}</h3>
              <p style={{ fontSize: '20px', marginTop: '10px' }}>
                Balance: ${account.balance.toFixed(2)}
              </p>
            </div>
          ))}
        </div>

        {selectedAccountData && (
          <div className="account-details" data-testid="account-details">
            <h2 data-testid="selected-account-name">{selectedAccountData.name}</h2>
            <p style={{ fontSize: '24px', marginTop: '10px' }} data-testid="selected-account-balance">
              ${selectedAccountData.balance.toFixed(2)}
            </p>
            <button
              className="btn"
              style={{ marginTop: '20px' }}
              data-testid="deposit-button"
              onClick={() => setShowDepositModal(true)}
            >
              Deposit
            </button>
            <button
              className="btn btn-secondary"
              style={{ marginTop: '20px', marginLeft: '10px' }}
              data-testid="withdraw-button"
            >
              Withdraw
            </button>
          </div>
        )}

        {transactions.length > 0 && (
          <div style={{ marginTop: '40px' }} data-testid="transactions-section">
            <h2>Recent Transactions</h2>
            <TransactionsTable transactions={transactions} />
          </div>
        )}
      </div>

      {showDepositModal && selectedAccount && (
        <DepositModal
          onClose={() => setShowDepositModal(false)}
          onDeposit={handleDeposit}
        />
      )}

      {showToast && (
        <Toast
          message={toastMessage}
          type="success"
          onClose={() => setShowToast(false)}
        />
      )}
    </div>
  );
}
