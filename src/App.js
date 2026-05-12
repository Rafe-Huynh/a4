import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Sidebar from './components/Sidebar'

const App = () => {
  return (
    <Router>
      <div className='app-layout'>
        <Sidebar />
        <main className='app-main'>
          <Routes>
            <Route path='/' element={<Dashboard />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App