import React from 'react'
import { useGlobalContext } from '../context'
import ArtistFilters from './ArtistFilters'
import ArtistRow from './ArtistRow'
import Pagination from './Pagination'

const ArtistsView = () => {
  const { paginatedArtists, currentPage, PER_PAGE } = useGlobalContext()

  return (
    <section className='view-section'>
      <ArtistFilters />

      <div className='table-wrapper'>
        <div className='table-header'>
          <span className='col-index'>#</span>
  <span className='col-name'>Name / Bio</span>
  <span className='col-type'>Type</span>
  <span className='col-nat'>Nationality</span>
  <span className='col-gender'>Gender</span>
  <span className='col-links'>Links</span>
        </div>

        <div className='table-body'>
          {paginatedArtists.length === 0 ? (
            <p className='no-results'>No results found. Try a different search or filter.</p>
          ) : (
            paginatedArtists.map((artist, i) => (
              <ArtistRow
                key={artist.id + i}
                artist={artist}
                index={currentPage * PER_PAGE + i}
              />
            ))
          )}
        </div>
      </div>

      <Pagination />
    </section>
  )
}

export default ArtistsView