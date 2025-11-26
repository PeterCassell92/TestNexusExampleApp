import { useState } from 'react';

interface BankDetails {
  bankName: string;
  accountNumber: string;
  sortCode: string;
  accountHolderName: string;
}

interface DepositModalProps {
  onClose: () => void;
  onDeposit: (amount: number, bankDetails: BankDetails) => void;
}

type Stage = 'bank-details' | 'amount' | 'confirmation';

export function DepositModal({ onClose, onDeposit }: DepositModalProps) {
  const [stage, setStage] = useState<Stage>('bank-details');
  const [bankDetails, setBankDetails] = useState<BankDetails>({
    bankName: '',
    accountNumber: '',
    sortCode: '',
    accountHolderName: '',
  });
  const [amount, setAmount] = useState('');

  const handleBankDetailsChange = (field: keyof BankDetails, value: string) => {
    setBankDetails((prev) => ({ ...prev, [field]: value }));
  };

  const canProceedFromBankDetails = () => {
    return (
      bankDetails.bankName.trim() !== '' &&
      bankDetails.accountNumber.trim() !== '' &&
      bankDetails.sortCode.trim() !== '' &&
      bankDetails.accountHolderName.trim() !== ''
    );
  };

  const canProceedFromAmount = () => {
    const parsedAmount = parseFloat(amount);
    return amount !== '' && parsedAmount > 0;
  };

  const handleProceedToAmount = () => {
    if (canProceedFromBankDetails()) {
      setStage('amount');
    }
  };

  const handleProceedToConfirmation = () => {
    if (canProceedFromAmount()) {
      setStage('confirmation');
    }
  };

  const handleSubmit = () => {
    const parsedAmount = parseFloat(amount);
    if (parsedAmount > 0 && canProceedFromBankDetails()) {
      onDeposit(parsedAmount, bankDetails);
    }
  };

  const renderBankDetailsStage = () => (
    <>
      <div className="modal-header" data-testid="deposit-modal-header">Deposit Funds - Bank Details</div>
      <div style={{ marginBottom: '20px', color: '#6c757d' }} data-testid="deposit-stage-indicator">
        Step 1 of 3: Enter your bank details
      </div>
      <div className="form-group">
        <label htmlFor="bank-name">Bank Name</label>
        <input
          id="bank-name"
          type="text"
          data-testid="bank-name-input"
          value={bankDetails.bankName}
          onChange={(e) => handleBankDetailsChange('bankName', e.target.value)}
          placeholder="e.g., Chase Bank"
          autoFocus
        />
      </div>
      <div className="form-group">
        <label htmlFor="account-holder-name">Account Holder Name</label>
        <input
          id="account-holder-name"
          type="text"
          data-testid="account-holder-name-input"
          value={bankDetails.accountHolderName}
          onChange={(e) => handleBankDetailsChange('accountHolderName', e.target.value)}
          placeholder="Full name on account"
        />
      </div>
      <div className="form-group">
        <label htmlFor="account-number">Account Number</label>
        <input
          id="account-number"
          type="text"
          data-testid="account-number-input"
          value={bankDetails.accountNumber}
          onChange={(e) => handleBankDetailsChange('accountNumber', e.target.value)}
          placeholder="Enter account number"
        />
      </div>
      <div className="form-group">
        <label htmlFor="sort-code">Sort Code</label>
        <input
          id="sort-code"
          type="text"
          data-testid="sort-code-input"
          value={bankDetails.sortCode}
          onChange={(e) => handleBankDetailsChange('sortCode', e.target.value)}
          placeholder="e.g., 12-34-56"
        />
      </div>
      <div className="modal-actions">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onClose}
          data-testid="deposit-cancel-button"
        >
          Cancel
        </button>
        <button
          type="button"
          className="btn"
          data-testid="deposit-next-button"
          onClick={handleProceedToAmount}
          disabled={!canProceedFromBankDetails()}
        >
          Next
        </button>
      </div>
    </>
  );

  const renderAmountStage = () => (
    <>
      <div className="modal-header" data-testid="deposit-modal-header">Deposit Funds - Amount</div>
      <div style={{ marginBottom: '20px', color: '#6c757d' }} data-testid="deposit-stage-indicator">
        Step 2 of 3: Enter deposit amount
      </div>
      <div className="form-group">
        <label htmlFor="deposit-amount">Amount</label>
        <input
          id="deposit-amount"
          type="number"
          step="0.01"
          min="0"
          data-testid="deposit-amount-input"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Enter amount"
          autoFocus
        />
      </div>
      <div className="modal-actions">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => setStage('bank-details')}
          data-testid="deposit-back-button"
        >
          Back
        </button>
        <button
          type="button"
          className="btn"
          data-testid="deposit-next-to-confirmation-button"
          onClick={handleProceedToConfirmation}
          disabled={!canProceedFromAmount()}
        >
          Next
        </button>
      </div>
    </>
  );

  const renderConfirmationStage = () => (
    <>
      <div className="modal-header" data-testid="deposit-modal-header">Deposit Funds - Confirmation</div>
      <div style={{ marginBottom: '20px', color: '#6c757d' }} data-testid="deposit-stage-indicator">
        Step 3 of 3: Confirm your deposit
      </div>
      <div style={{ marginBottom: '20px' }} data-testid="deposit-confirmation-details">
        <h3 style={{ marginBottom: '15px', fontSize: '18px' }}>Deposit Details</h3>
        <div style={{ padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
          <div style={{ marginBottom: '10px' }} data-testid="confirmation-amount">
            <strong>Amount:</strong> ${parseFloat(amount).toFixed(2)}
          </div>
          <div style={{ marginBottom: '10px' }} data-testid="confirmation-bank-name">
            <strong>Bank Name:</strong> {bankDetails.bankName}
          </div>
          <div style={{ marginBottom: '10px' }} data-testid="confirmation-account-holder">
            <strong>Account Holder:</strong> {bankDetails.accountHolderName}
          </div>
          <div style={{ marginBottom: '10px' }} data-testid="confirmation-account-number">
            <strong>Account Number:</strong> {bankDetails.accountNumber}
          </div>
          <div data-testid="confirmation-sort-code">
            <strong>Sort Code:</strong> {bankDetails.sortCode}
          </div>
        </div>
      </div>
      <div className="modal-actions">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => setStage('amount')}
          data-testid="deposit-back-to-amount-button"
        >
          Back
        </button>
        <button
          type="button"
          className="btn"
          data-testid="deposit-proceed-button"
          onClick={handleSubmit}
        >
          Proceed
        </button>
      </div>
    </>
  );

  return (
    <div className="modal-overlay" data-testid="deposit-modal-overlay">
      <div className="modal-content" data-testid="deposit-modal" style={{ minWidth: '500px' }}>
        {stage === 'bank-details' && renderBankDetailsStage()}
        {stage === 'amount' && renderAmountStage()}
        {stage === 'confirmation' && renderConfirmationStage()}
      </div>
    </div>
  );
}
