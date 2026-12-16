import type { Transaction } from '../types'
import { formatCurrency } from '../utils/format'

interface Props {
  transaction: Transaction
  onDelete: (id: string) => void
}

export function TransactionRow({ transaction, onDelete }: Props) {
  const { merchant, category, amount } = transaction
  const isCredit = amount > 0
  const amountClass = isCredit ? 'amount-credit' : 'amount-debit'

  return (
    <li className="transaction-row">
      <div className="transaction-main">
        <span className="transaction-merchant">{merchant}</span>
        <span className="transaction-category">{category}</span>
      </div>
      <span className={`transaction-amount ${amountClass}`}>
        {isCredit ? '+' : ''}
        {formatCurrency(Math.abs(amount))}
      </span>
      <button
        id={`delete-${transaction.id}`}
        type="button"
        className="delete-transaction-button"
        aria-label={`Delete ${merchant} transaction`}
        aria-haspopup="dialog"
        onClick={() => onDelete(transaction.id)}
      >
        <svg
          aria-hidden="true"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7" />
        </svg>
      </button>
    </li>
  )
}
