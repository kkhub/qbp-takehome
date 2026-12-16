import type { Transaction, TransactionCategory } from '../types'

export interface DayBucket {
  date: string
  transactions: Transaction[]
}

export function filterByCategory(
  transactions: readonly Transaction[],
  selectedCategories: readonly TransactionCategory[],
): readonly Transaction[] {
  if (selectedCategories.length === 0) return transactions

  return transactions.filter((transaction) => selectedCategories.includes(transaction.category))
}

export function filterByMerchant(
  transactions: readonly Transaction[],
  searchQuery: string,
): readonly Transaction[] {
  const query = searchQuery.trim().toLowerCase()
  if (!query) return transactions

  return transactions.filter((transaction) => transaction.merchant.toLowerCase().includes(query))
}

// Cheap enough to call on every render — do not store the result in state.
export function groupByDay(transactions: readonly Transaction[]): DayBucket[] {
  const groups = new Map<string, Transaction[]>()
  for (const transaction of transactions) {
    const bucket = groups.get(transaction.date) ?? []
    bucket.push(transaction)
    groups.set(transaction.date, bucket)
  }
  return Array.from(groups, ([date, items]) => ({ date, transactions: items })).sort((a, b) =>
    b.date.localeCompare(a.date),
  )
}
