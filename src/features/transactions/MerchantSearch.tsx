import { useRef } from 'react'

interface Props {
  searchQuery: string
  onChange: (query: string) => void
}

export function MerchantSearch({ searchQuery, onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null)

  function clearSearch() {
    onChange('')
    inputRef.current?.focus()
  }

  return (
    <div className="merchant-search">
      <label>
        Search merchants
        <input
          ref={inputRef}
          type="search"
          value={searchQuery}
          onChange={(event) => onChange(event.target.value)}
        />
      </label>
      {searchQuery && (
        <button type="button" onClick={clearSearch}>
          Clear search
        </button>
      )}
    </div>
  )
}
