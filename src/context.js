import React, { useState, useContext, useMemo } from 'react'
import artists from './data/artists'
 
const AppContext = React.createContext()
 
const AppProvider = ({ children }) => {
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('All')
  const [natFilter, setNatFilter] = useState('All')
  const [activeView, setActiveView] = useState('timeline')
  const [yearRange, setYearRange] = useState([1929, 1989])
  const [currentPage, setCurrentPage] = useState(0)
 
  const PER_PAGE = 20
 
  const uniqueNationalities = useMemo(() => {
    const nats = new Set(artists.map((a) => a.nat).filter(Boolean))
    return ['All', ...Array.from(nats).sort()]
  }, [])
 
  const filteredArtists = useMemo(() => {
    return artists.filter((artist) => {
      const query = search.toLowerCase()
      if (query && !artist.name.toLowerCase().includes(query) && !artist.nat.toLowerCase().includes(query)) {
        return false
      }
      if (typeFilter !== 'All' && artist.type !== typeFilter) return false
      if (natFilter !== 'All' && artist.nat !== natFilter) return false
      return true
    })
  }, [search, typeFilter, natFilter])
 
  const totalPages = Math.ceil(filteredArtists.length / PER_PAGE)
  const paginatedArtists = filteredArtists.slice(currentPage * PER_PAGE, (currentPage + 1) * PER_PAGE)
 
  const handleSearchChange = (value) => {
    setSearch(value)
    setCurrentPage(0)
  }
 
  const handleTypeFilter = (value) => {
    setTypeFilter(value)
    setCurrentPage(0)
  }
 
  const handleNatFilter = (value) => {
    setNatFilter(value)
    setCurrentPage(0)
  }
 
  return (
    <AppContext.Provider
      value={{
        search,
        typeFilter,
        natFilter,
        activeView,
        yearRange,
        currentPage,
        uniqueNationalities,
        filteredArtists,
        paginatedArtists,
        totalPages,
        PER_PAGE,
        setActiveView,
        setYearRange,
        setCurrentPage,
        handleSearchChange,
        handleTypeFilter,
        handleNatFilter,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}
 
const useGlobalContext = () => {
  return useContext(AppContext)
}
 
export { AppContext, AppProvider, useGlobalContext }