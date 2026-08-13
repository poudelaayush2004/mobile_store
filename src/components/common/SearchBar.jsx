import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import productsData from '../../data/products'
import categories from '../../data/categories'
import { getSearchSuggestions } from '../../utils/productFilters'
import useDebounce from '../../hooks/useDebounce'
import SearchSuggestions from './SearchSuggestions'

function SearchBar({
  placeholder = 'Search phones, tablets, accessories…',
  variant = 'solid',
  className = '',
  autoFocus = false,
  defaultValue = '',
}) {
  const [query, setQuery] = useState(defaultValue)
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const navigate = useNavigate()

  const debouncedQuery = useDebounce(query, 200)

  const suggestions = useMemo(
    () => (debouncedQuery.trim() ? getSearchSuggestions(debouncedQuery, productsData, categories) : []),
    [debouncedQuery],
  )

  const goToSearch = (term) => {
    const t = term.trim()
    if (!t) return
    navigate(`/search?q=${encodeURIComponent(t)}`)
    setOpen(false)
    setActiveIndex(-1)
    setQuery(t)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (activeIndex >= 0 && suggestions[activeIndex]) {
      const s = suggestions[activeIndex]
      goToSearch(s.type === 'product' ? s.label : s.value)
    } else {
      goToSearch(query)
    }
  }

  const handleSelect = (suggestion) => {
    goToSearch(suggestion.type === 'product' ? suggestion.label : suggestion.value)
  }

  const handleKeyDown = (event) => {
    if (!suggestions.length) return
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setOpen(true)
      setActiveIndex((i) => (i + 1) % suggestions.length)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((i) => (i - 1 + suggestions.length) % suggestions.length)
    } else if (event.key === 'Escape') {
      setOpen(false)
      setActiveIndex(-1)
    }
  }

  const containerStyle =
    variant === 'ghost'
      ? 'border-transparent bg-slate-100 focus-within:border-navy-950 focus-within:bg-white'
      : 'border-slate-200 bg-white focus-within:border-navy-950'

  return (
    <div className={`relative ${className}`}>
      <form
        onSubmit={handleSubmit}
        role="search"
        className={`flex items-center gap-2 rounded-full border px-4 py-2 transition-colors ${containerStyle}`}
      >
        <Search className="size-4 shrink-0 text-slate-400" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value)
            setActiveIndex(-1)
            setOpen(true)
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => {
            setOpen(false)
            setActiveIndex(-1)
          }}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          autoFocus={autoFocus}
          autoComplete="off"
          className="w-full bg-transparent text-sm text-navy-950 placeholder:text-slate-400 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
        />
        <button type="submit" className="sr-only">
          Search
        </button>
      </form>
      {open && (
        <SearchSuggestions
          suggestions={suggestions}
          activeIndex={activeIndex}
          onSelect={handleSelect}
        />
      )}
    </div>
  )
}

export default SearchBar
