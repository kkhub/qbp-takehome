import { useLayoutEffect, useRef } from 'react'
import type { Transaction } from '../../types'
import { formatCurrency } from '../../utils/format'

interface Props {
  transaction: Transaction
  onConfirm: () => void
  onCancel: () => void
}

export function DeleteTransactionDialog({ transaction, onConfirm, onCancel }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const { merchant, category, date, amount } = transaction
  const displayDate = new Date(date).toLocaleDateString('en-US', {
    dateStyle: 'medium',
    timeZone: 'UTC',
  })

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    dialog.showModal()
    return () => dialog.close()
  }, [])

  return (
    <dialog
      ref={dialogRef}
      className="delete-dialog"
      aria-labelledby="delete-title"
      aria-describedby="delete-details delete-warning"
      onCancel={onCancel}
    >
      <h2 id="delete-title">Delete transaction?</h2>
      <div id="delete-details">
        <strong>{merchant}</strong>
        <p>
          {category} · <time dateTime={date}>{displayDate}</time>
        </p>
        <p>
          {amount > 0 ? 'Credit' : 'Debit'} · {formatCurrency(Math.abs(amount))}
        </p>
      </div>
      <p id="delete-warning">You won’t be able to undo this action.</p>
      <div className="form-actions">
        <button type="button" className="button" onClick={onCancel}>
          Cancel
        </button>
        <button type="button" className="button button-danger" onClick={onConfirm}>
          Delete
        </button>
      </div>
    </dialog>
  )
}
