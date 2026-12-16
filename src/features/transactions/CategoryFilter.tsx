import { useRef } from 'react'
import { TRANSACTION_CATEGORIES, type TransactionCategory } from '../../types'

interface Props {
  selectedCategories: readonly TransactionCategory[]
  onChange: (categories: TransactionCategory[]) => void
}

export function CategoryFilter({ selectedCategories, onChange }: Props) {
  const summaryRef = useRef<HTMLElement>(null)
  const count = selectedCategories.length

  function removeCategory(category: TransactionCategory) {
    onChange(selectedCategories.filter((item) => item !== category))
  }

  return (
    <div className="category-filter">
      <details>
        <summary ref={summaryRef}>
          {count === 0
            ? 'All categories'
            : `${count} ${count === 1 ? 'category' : 'categories'} selected`}
        </summary>
        <fieldset>
          <legend>Filter by category</legend>
          <button type="button" onClick={() => onChange([])}>
            All categories
          </button>
          {TRANSACTION_CATEGORIES.map((category) => (
            <label key={category}>
              <input
                type="checkbox"
                checked={selectedCategories.includes(category)}
                onChange={(event) => {
                  if (event.target.checked) onChange([...selectedCategories, category])
                  else removeCategory(category)
                }}
              />
              {category}
            </label>
          ))}
        </fieldset>
      </details>
      {count > 0 && (
        <div className="category-selections">
          {selectedCategories.map((category) => (
            <button
              key={category}
              type="button"
              aria-label={`Remove ${category} filter`}
              onClick={() => {
                summaryRef.current?.focus()
                removeCategory(category)
              }}
            >
              {category} <span aria-hidden="true">×</span>
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              summaryRef.current?.focus()
              onChange([])
            }}
          >
            Clear categories
          </button>
        </div>
      )}
    </div>
  )
}
