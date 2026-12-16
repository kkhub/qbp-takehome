import { TRANSACTION_CATEGORIES, type Transaction, type TransactionCategory } from '../../types'

export interface TransactionFormValues {
  merchant: string
  category: string
  amount: string
  date: string
  direction: 'debit' | 'credit'
}

export interface TransactionFormErrors {
  merchant?: string
  category?: string
  amount?: string
  date?: string
}

type ValidatedValues = TransactionFormValues & { category: TransactionCategory }

type ValidationResult =
  | { valid: false; errors: TransactionFormErrors }
  | { valid: true; values: ValidatedValues }

function validateAmount(amount: string): string | undefined {
  if (!amount) return 'Enter an amount'
  if (!/^\d+(\.\d+)?$/.test(amount)) return 'Enter a valid amount'
  if (/\.\d{3,}$/.test(amount)) return 'Use no more than two decimal places'

  const value = Number(amount)
  if (!Number.isFinite(value)) return 'Enter a valid amount'
  if (value <= 0) return 'Enter an amount greater than zero'
}

function isCalendarDate(date: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date.startsWith('0000')) return false

  // Round-trip in UTC to catch dates like February 30 without local time shifts.
  const parsed = new Date(date)
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === date
}

export function validateTransactionForm(values: TransactionFormValues): ValidationResult {
  const errors: TransactionFormErrors = {}
  const merchant = values.merchant.trim()
  const category = TRANSACTION_CATEGORIES.find((option) => option === values.category)
  const amountError = validateAmount(values.amount)

  if (!merchant) errors.merchant = 'Enter a merchant name'
  if (!category) errors.category = 'Select a valid category'
  if (amountError) errors.amount = amountError
  if (!values.date) errors.date = 'Select a date'
  else if (!isCalendarDate(values.date)) errors.date = 'Enter a valid date'

  if (!category || Object.keys(errors).length > 0) return { valid: false, errors }
  return { valid: true, values: { ...values, merchant, category } }
}

export function createTransaction(values: ValidatedValues): Transaction {
  const amount = Number(values.amount)
  return {
    id: crypto.randomUUID(),
    merchant: values.merchant,
    category: values.category,
    date: values.date,
    amount: values.direction === 'debit' ? -amount : amount,
  }
}
