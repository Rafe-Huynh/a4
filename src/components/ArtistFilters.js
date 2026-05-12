import React from 'react'
import { useGlobalContext } from '../context'

const ArtistFilters = () => {
  const {
    search,
    typeFilter,
    natFilter,
    uniqueNationalities,
    filteredArtists,
    handleSearchChange,
    handleTypeFilter,
    handleNatFilter,
  } = useGlobalContext()

  return (
    <section className='filters-bar'>
      <span className='filter-count' style={{ marginLeft: 'auto' }}>{filteredArtists.length.toLocaleString()} results</span>

      <div className='filter-group' style={{ marginLeft: 'auto' }}>
        <label htmlFor='search' className='filter-label'>Search</label>
        <input
          type='text'
          id='search'
          className='filter-input'
          placeholder='Search by name or nationality…'
          value={search}
          onChange={(e) => handleSearchChange(e.target.value)}
        />
      </div>

      <div className='filter-group'>
        <label htmlFor='type' className='filter-label'>Type</label>
        <select
          id='type'
          className='filter-select'
          value={typeFilter}
          onChange={(e) => handleTypeFilter(e.target.value)}
        >
          <option>All</option>
          <option value='Individual'>Individual</option>
          <option value='Institution'>Institution</option>
        </select>
      </div>

      <div className='filter-group'>
        <label htmlFor='nationality' className='filter-label'>Nationality</label>
        <select
          id='nationality'
          className='filter-select'
          value={natFilter}
          onChange={(e) => handleNatFilter(e.target.value)}
        >
          {uniqueNationalities.map((nat) => (
            <option key={nat}>{nat}</option>
          ))}
        </select>
      </div>
    </section>
  )
}

export default ArtistFilters