import { useState, useMemo } from 'react';
import { TransactionRecord } from '../types/Transaction';

interface TransactionsTableProps {
  transactions: TransactionRecord[];
}

export function TransactionsTable({ transactions }: TransactionsTableProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  // Calculate pagination
  const totalPages = Math.ceil(transactions.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentTransactions = useMemo(
    () => transactions.slice(startIndex, endIndex),
    [transactions, startIndex, endIndex]
  );

  const handlePrevPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  const handlePageClick = (page: number) => {
    setCurrentPage(page);
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(date);
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value);
  };

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxPagesToShow = 5;

    if (totalPages <= maxPagesToShow) {
      // Show all pages if total is small
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Always show first page
      pages.push(1);

      if (currentPage > 3) {
        pages.push('...');
      }

      // Show pages around current page
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      if (currentPage < totalPages - 2) {
        pages.push('...');
      }

      // Always show last page
      pages.push(totalPages);
    }

    return pages;
  };

  return (
    <div data-testid="transactions-table-container">
      <div style={{ overflowX: 'auto' }}>
        <table
          data-testid="transactions-table"
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            marginTop: '20px',
          }}
        >
          <thead>
            <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
              <th style={{ padding: '12px', textAlign: 'left', fontWeight: 600 }}>Reference</th>
              <th style={{ padding: '12px', textAlign: 'left', fontWeight: 600 }}>Value</th>
              <th style={{ padding: '12px', textAlign: 'left', fontWeight: 600 }}>Date</th>
              <th style={{ padding: '12px', textAlign: 'left', fontWeight: 600 }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {currentTransactions.map((transaction) => (
              <tr
                key={transaction.id}
                data-testid={`transaction-row-${transaction.id}`}
                style={{
                  borderBottom: '1px solid #dee2e6',
                }}
              >
                <td
                  style={{ padding: '12px', fontFamily: 'monospace' }}
                  data-testid={`transaction-reference-${transaction.id}`}
                >
                  {transaction.reference}
                </td>
                <td
                  style={{ padding: '12px', fontWeight: 500 }}
                  data-testid={`transaction-value-${transaction.id}`}
                >
                  {formatCurrency(transaction.value)}
                </td>
                <td
                  style={{ padding: '12px' }}
                  data-testid={`transaction-date-${transaction.id}`}
                >
                  {formatDate(transaction.date)}
                </td>
                <td style={{ padding: '12px' }} data-testid={`transaction-status-${transaction.id}`}>
                  <span
                    style={{
                      padding: '4px 12px',
                      borderRadius: '12px',
                      fontSize: '14px',
                      backgroundColor:
                        transaction.status === 'Pending' ? '#fff3cd' : '#d1e7dd',
                      color: transaction.status === 'Pending' ? '#856404' : '#0f5132',
                    }}
                  >
                    {transaction.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      <div
        data-testid="pagination-controls"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: '20px',
          padding: '20px 0',
        }}
      >
        <div style={{ fontSize: '14px', color: '#6c757d' }}>
          Showing {startIndex + 1} to {Math.min(endIndex, transactions.length)} of{' '}
          {transactions.length} transactions
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={handlePrevPage}
            disabled={currentPage === 1}
            data-testid="pagination-prev"
            style={{
              padding: '8px 16px',
              border: '1px solid #dee2e6',
              borderRadius: '4px',
              backgroundColor: currentPage === 1 ? '#f8f9fa' : 'white',
              cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
              color: currentPage === 1 ? '#6c757d' : '#212529',
            }}
          >
            Previous
          </button>

          {getPageNumbers().map((page, index) => (
            <button
              key={index}
              onClick={() => typeof page === 'number' && handlePageClick(page)}
              disabled={typeof page === 'string'}
              data-testid={
                typeof page === 'number' ? `pagination-page-${page}` : undefined
              }
              style={{
                padding: '8px 12px',
                border: '1px solid #dee2e6',
                borderRadius: '4px',
                backgroundColor:
                  currentPage === page
                    ? '#3498db'
                    : typeof page === 'string'
                    ? 'transparent'
                    : 'white',
                color: currentPage === page ? 'white' : '#212529',
                cursor: typeof page === 'string' ? 'default' : 'pointer',
                fontWeight: currentPage === page ? 600 : 400,
              }}
            >
              {page}
            </button>
          ))}

          <button
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
            data-testid="pagination-next"
            style={{
              padding: '8px 16px',
              border: '1px solid #dee2e6',
              borderRadius: '4px',
              backgroundColor: currentPage === totalPages ? '#f8f9fa' : 'white',
              cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
              color: currentPage === totalPages ? '#6c757d' : '#212529',
            }}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
