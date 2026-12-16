import { useAppSelector } from '../../app/hooks'
import { DayGroup } from '../../components/DayGroup'
import { groupByDay } from '../../utils/transactions'

export function TransactionList() {
  const transactions = useAppSelector((state) => state.transactions.transactions)
  const grouped = groupByDay(transactions)

  return (
    <>
      {grouped.map(({ date, transactions: dayTransactions }) => (
        <DayGroup key={date} date={date} transactions={dayTransactions} />
      ))}
    </>
  )
}
