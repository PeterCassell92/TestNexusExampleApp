export interface TransactionRecord {
  id: string;
  reference: string;
  value: number;
  date: Date;
  status: 'Pending' | 'Completed';
}
