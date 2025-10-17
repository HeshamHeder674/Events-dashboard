'use client'

import { useState, useCallback } from 'react'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { Search, X } from 'lucide-react'
import { EventSearchParams } from '@/types/event'
import { debounce } from '@/lib/utils'

interface SearchBarProps {
  onSearch: (params: EventSearchParams) => void
  isLoading?: boolean
}

export default function SearchBar({ onSearch, isLoading }: SearchBarProps) {
  const [keyword, setKeyword] = useState('')
  const [city, setCity] = useState('')
  const [stateCode, setStateCode] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [showAdvanced, setShowAdvanced] = useState(false)

  // Debounced search function
  const debouncedSearch = useCallback(
    debounce((params: EventSearchParams) => {
      onSearch(params)
    }, 500),
    [onSearch]
  )

  const handleSearch = () => {
    const params: EventSearchParams = {
      keyword: keyword.trim() || undefined,
      city: city.trim() || undefined,
      stateCode: stateCode.trim() || undefined,
      countryCode: 'US', // Default to US
      startDateTime: startDate ? `${startDate}T00:00:00Z` : undefined,
      endDateTime: endDate ? `${endDate}T23:59:59Z` : undefined,
    }
    onSearch(params)
  }

  const handleKeywordChange = (value: string) => {
    setKeyword(value)
    if (value.trim().length >= 3 || value.trim().length === 0) {
      debouncedSearch({
        keyword: value.trim() || undefined,
        city: city.trim() || undefined,
        stateCode: stateCode.trim() || undefined,
        countryCode: 'US',
      })
    }
  }

  const handleClear = () => {
    setKeyword('')
    setCity('')
    setStateCode('')
    setStartDate('')
    setEndDate('')
    onSearch({ countryCode: 'US' })
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 space-y-4">
      <div className="flex gap-2">
        <div className="flex-1">
          <Input
            placeholder="Search events (e.g., concerts, sports, theater)..."
            value={keyword}
            onChange={(e) => handleKeywordChange(e.target.value)}
            disabled={isLoading}
          />
        </div>
        <Button
          onClick={handleSearch}
          disabled={isLoading}
          className="px-6"
        >
          <Search size={20} className="mr-2" />
          Search
        </Button>
        {(keyword || city || stateCode || startDate || endDate) && (
          <Button
            variant="outline"
            onClick={handleClear}
            disabled={isLoading}
          >
            <X size={20} />
          </Button>
        )}
      </div>

      <div className="flex items-center">
        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="text-sm text-blue-600 hover:text-blue-700 font-medium"
        >
          {showAdvanced ? 'Hide' : 'Show'} Advanced Filters
        </button>
      </div>

      {showAdvanced && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t">
          <Input
            label="City"
            placeholder="e.g., New York"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            disabled={isLoading}
          />
          <Input
            label="State Code"
            placeholder="e.g., NY"
            value={stateCode}
            onChange={(e) => setStateCode(e.target.value)}
            disabled={isLoading}
            maxLength={2}
          />
          <Input
            label="Start Date"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            disabled={isLoading}
          />
          <Input
            label="End Date"
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            disabled={isLoading}
            min={startDate}
          />
        </div>
      )}

      <div className="text-xs text-gray-500">
        <p>💡 Tip: Search for specific events, artists, venues, or browse by location and date.</p>
      </div>
    </div>
  )
}
