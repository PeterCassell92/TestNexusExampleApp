import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sidebar } from '../components/Sidebar';
import { TransactionsTable } from '../components/TransactionsTable';
import { generateTransactions } from '../utils/generateTransactions';

export function DashboardPage() {
  const [sidebarExpanded, setSidebarExpanded] = useState(false);
  const [showTransactions, setShowTransactions] = useState(false);
  const navigate = useNavigate();

  const transactions = useMemo(() => generateTransactions(), []);

  const handleMenuClick = (path: string) => {
    navigate(path);
  };

  return (
    <div className="app-container">
      <Sidebar
        expanded={sidebarExpanded}
        onToggle={() => setSidebarExpanded(!sidebarExpanded)}
        onMenuClick={handleMenuClick}
      />
      <div className="main-content">
        <h1 data-testid="dashboard-title">Dashboard</h1>
        <p>Welcome to your Enterprise Banking Dashboard</p>

        <div style={{ marginTop: '30px' }}>
          <h2>Quick Stats</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginTop: '20px' }}>
            <div className="account-card" data-testid="total-balance-card">
              <h3>Total Balance</h3>
              <p style={{ fontSize: '24px', fontWeight: 'bold', marginTop: '10px' }}>$12,450.00</p>
            </div>
            <div className="account-card" data-testid="active-accounts-card">
              <h3>Active Accounts</h3>
              <p style={{ fontSize: '24px', fontWeight: 'bold', marginTop: '10px' }}>3</p>
            </div>
            <div className="account-card" data-testid="pending-transactions-card">
              <h3>Pending Transactions</h3>
              <p style={{ fontSize: '24px', fontWeight: 'bold', marginTop: '10px' }}>2</p>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setShowTransactions(!showTransactions);
                }}
                data-testid="see-all-transactions-link"
                style={{
                  marginTop: '15px',
                  display: 'inline-block',
                  color: '#3498db',
                  textDecoration: 'none',
                  fontSize: '14px',
                }}
              >
                {showTransactions ? 'Hide transactions' : 'See all transactions'}
              </a>
            </div>
          </div>
        </div>

        {showTransactions && (
          <div style={{ marginTop: '40px' }}>
            <h2>Transaction History</h2>
            <TransactionsTable transactions={transactions} />
          </div>
        )}
      </div>
    </div>
  );
}
