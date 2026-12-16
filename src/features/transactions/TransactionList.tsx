import { useLayoutEffect, useRef, useState } from 'react'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { DayGroup } from '../../components/DayGroup'
import type { TransactionCategory } from '../../types'
import { filterByCategory, filterByMerchant, groupByDay } from '../../utils/transactions'
import { CategoryFilter } from './CategoryFilter'
import { DeleteTransactionDialog } from './DeleteTransactionDialog'
import { MerchantSearch } from './MerchantSearch'
import { removeTransaction } from './transactionsSlice'

export function TransactionList() {
  const dispatch = useAppDispatch()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategories, setSelectedCategories] = useState<TransactionCategory[]>([])
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null)
  const focusTarget = useRef<string | null>(null)
  const transactions = useAppSelector((state) => state.transactions.transactions)
  const categoryMatches = filterByCategory(transactions, selectedCategories)
  const visibleTransactions = filterByMerchant(categoryMatches, searchQuery)
  const grouped = groupByDay(visibleTransactions)
  const pendingTransaction = transactions.find((transaction) => transaction.id === pendingDeleteId)

  useLayoutEffect(() => {
    if (focusTarget.current) {
      document.getElementById(focusTarget.current)?.focus()
      focusTarget.current = null
    }
  }, [transactions])

  function clearAllFilters() {
    setSearchQuery('')
    setSelectedCategories([])
    document.querySelector<HTMLInputElement>('.merchant-search input')?.focus()
  }

  function handleConfirmDelete() {
    if (!pendingTransaction) return

    // Follow the displayed day order, which can differ from insertion order.
    const rows = grouped.flatMap((group) => group.transactions)
    const index = rows.indexOf(pendingTransaction)
    const neighbor = rows[index + 1] ?? rows[index - 1]
    focusTarget.current = neighbor ? `delete-${neighbor.id}` : 'empty-transactions'

    dispatch(removeTransaction(pendingTransaction.id))
    setPendingDeleteId(null)
  }

  if (transactions.length === 0) {
    return (
      <div className="empty-state">
        <h2 id="empty-transactions" tabIndex={-1}>
          No transactions yet
        </h2>
        <p>Add a transaction to get started.</p>
      </div>
    )
  }

  return (
    <>
      <MerchantSearch searchQuery={searchQuery} onChange={setSearchQuery} />
      <CategoryFilter selectedCategories={selectedCategories} onChange={setSelectedCategories} />
      {grouped.length === 0 && (
        <div className="empty-state">
          <h2 id="empty-transactions" tabIndex={-1}>
            No matching transactions
          </h2>
          <p>Try a different merchant or category.</p>
          <button className="button" type="button" onClick={clearAllFilters}>
            Clear all filters
          </button>
        </div>
      )}
      {grouped.map(({ date, transactions: dayTransactions }) => (
        <DayGroup
          key={date}
          date={date}
          transactions={dayTransactions}
          onDelete={setPendingDeleteId}
        />
      ))}
      {pendingTransaction && (
        <DeleteTransactionDialog
          transaction={pendingTransaction}
          onCancel={() => setPendingDeleteId(null)}
          onConfirm={handleConfirmDelete}
        />
      )}
    </>
  )
}
