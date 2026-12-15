import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { transactions as seedTransactions } from '../../data/transactions'
import type { Transaction } from '../../types'

interface TransactionsState {
  transactions: Transaction[]
}

const initialState: TransactionsState = {
  transactions: [...seedTransactions],
}

const transactionsSlice = createSlice({
  name: 'transactions',
  initialState,
  reducers: {
    addTransaction(state, action: PayloadAction<Transaction>) {
      state.transactions.unshift(action.payload)
    },
    removeTransaction(state, action: PayloadAction<string>) {
      state.transactions = state.transactions.filter(
        (transaction) => transaction.id !== action.payload,
      )
    },
  },
})

export const { addTransaction, removeTransaction } = transactionsSlice.actions
export default transactionsSlice.reducer
