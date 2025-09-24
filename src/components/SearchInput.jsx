import { useState } from 'react'

export default function SearchInput({ onSearch }) {
  const [query, setQuery] = useState('')

  const handleChange = (e) => {
    const value = e.target.value
    setQuery(value)
    onSearch(value)
  }

  return (
    <input
      value={query}
      onChange={handleChange}
      className="w-full p-2 border border-gray-300 rounded shadow"
      type="text"
      placeholder="Buscar usuarios..."
    />
  )
}