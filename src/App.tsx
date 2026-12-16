import { useState } from 'react'
import { TransactionForm } from './features/transactions/TransactionForm'
import { TransactionList } from './features/transactions/TransactionList'

export default function App() {
  const [isFormOpen, setIsFormOpen] = useState(false)

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <h1>Transactions</h1>
          <p className="subtitle">Transaction history</p>
        </div>
        {!isFormOpen && (
          <button
            className="button button-primary"
            type="button"
            onClick={() => setIsFormOpen(true)}
          >
            + Add transaction
          </button>
        )}
      </header>
      <main className="app-main">
        {isFormOpen && <TransactionForm onCancel={() => setIsFormOpen(false)} />}
        <TransactionList />
      </main>
    </div>
  )
}
