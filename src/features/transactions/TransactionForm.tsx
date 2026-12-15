import { useState, type ChangeEvent, type FormEvent } from 'react'
import { useAppDispatch } from '../../app/hooks'
import { TRANSACTION_CATEGORIES } from '../../types'
import { addTransaction } from './transactionsSlice'
import {
  createTransaction,
  validateTransactionForm,
  type TransactionFormErrors,
  type TransactionFormValues,
} from './transactionFormUtils'

function createInitialFormValues(): TransactionFormValues {
  const today = new Date()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')

  return {
    merchant: '',
    category: '',
    amount: '',
    date: `${today.getFullYear()}-${month}-${day}`,
    direction: 'debit',
  }
}

interface Props {
  onCancel: () => void
}

export function TransactionForm({ onCancel }: Props) {
  const dispatch = useAppDispatch()
  const [values, setValues] = useState(createInitialFormValues)
  const [errors, setErrors] = useState<TransactionFormErrors>({})

  function fieldProps(field: keyof TransactionFormErrors) {
    return {
      name: field,
      value: values[field],
      required: true,
      'aria-invalid': Boolean(errors[field]),
      'aria-describedby': errors[field] ? `${field}-error` : undefined,
      onChange(event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
        const value = event.currentTarget.value
        setValues((current) => ({ ...current, [field]: value }))
        if (errors[field]) {
          const nextErrors = { ...errors }
          delete nextErrors[field]
          setErrors(nextErrors)
        }
      },
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const result = validateTransactionForm(values)
    if (!result.valid) {
      setErrors(result.errors)
      // Wait for React to associate the new error messages before moving focus.
      requestAnimationFrame(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus())
      return
    }

    const transaction = createTransaction(result.values)
    dispatch(addTransaction(transaction))
    setErrors({})
    setValues((current) => ({ ...current, merchant: '', amount: '' }))
  }

  return (
    <form className="transaction-form" noValidate onSubmit={handleSubmit}>
      <h2>Add transaction</h2>
      <div className="form-field">
        <label>
          Merchant
          <input type="text" {...fieldProps('merchant')} />
        </label>
        {errors.merchant && <p id="merchant-error">{errors.merchant}</p>}
      </div>

      <div className="form-field">
        <label>
          Category
          <select {...fieldProps('category')}>
            <option value="">Select category</option>
            {TRANSACTION_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>
        {errors.category && <p id="category-error">{errors.category}</p>}
      </div>

      <fieldset className="direction-options">
        <legend>Transaction direction</legend>
        {(['debit', 'credit'] as const).map((direction) => (
          <label key={direction}>
            <input
              type="radio"
              name="direction"
              value={direction}
              checked={values.direction === direction}
              onChange={() => setValues((current) => ({ ...current, direction }))}
            />
            {direction === 'debit' ? 'Debit' : 'Credit'}
          </label>
        ))}
      </fieldset>

      <div className="amount-date">
        <div className="form-field">
          <label>
            Amount (USD)
            <input type="text" inputMode="decimal" {...fieldProps('amount')} />
          </label>
          {errors.amount && <p id="amount-error">{errors.amount}</p>}
        </div>

        <div className="form-field">
          <label>
            Date
            <input type="date" {...fieldProps('date')} />
          </label>
          {errors.date && <p id="date-error">{errors.date}</p>}
        </div>
      </div>
      <div className="form-actions">
        <button className="button" type="button" onClick={onCancel}>
          Cancel
        </button>
        <button className="button button-primary" type="submit">
          Add transaction
        </button>
      </div>
    </form>
  )
}
