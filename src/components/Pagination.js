import React from 'react'
import { useGlobalContext } from '../context'

const Pagination = () => {
  const { currentPage, totalPages, setCurrentPage } = useGlobalContext()

  if (totalPages <= 1) return null

  const getPageNumbers = () => {
    const pages = []

    if (totalPages <= 7) {
      // Show all pages if 7 or fewer
      for (let i = 0; i < totalPages; i++) pages.push(i)
      return pages
    }

    // Always show first page
    pages.push(0)

    if (currentPage <= 3) {
      // Near the start: 1 2 3 4 5 ... last
      pages.push(1, 2, 3, 4, '...', totalPages - 1)
    } else if (currentPage >= totalPages - 4) {
      // Near the end: 1 ... last-4 last-3 last-2 last-1 last
      pages.push('...', totalPages - 5, totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1)
    } else {
      // Middle: 1 ... prev current next ... last
      pages.push('...', currentPage - 1, currentPage, currentPage + 1, '...end', totalPages - 1)
    }

    return pages
  }

  return (
    <div className='pagination'>
      <button
        className='page-btn'
        disabled={currentPage === 0}
        onClick={() => setCurrentPage((p) => Math.max(0, p - 1))}
      >
        ←
      </button>

      {getPageNumbers().map((page, i) => {
        if (page === '...' || page === '...end') {
          return (
            <span key={page + i} className='page-ellipsis'>
              …
            </span>
          )
        }
        return (
          <button
            key={page}
            className={`page-btn ${currentPage === page ? 'page-btn-active' : ''}`}
            onClick={() => setCurrentPage(page)}
          >
            {page + 1}
          </button>
        )
      })}

      <button
        className='page-btn'
        disabled={currentPage >= totalPages - 1}
        onClick={() => setCurrentPage((p) => Math.min(totalPages - 1, p + 1))}
      >
        →
      </button>
    </div>
  )
}

export default Pagination