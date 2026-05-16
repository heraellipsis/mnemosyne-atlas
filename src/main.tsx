import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import { DataProvider } from './store'
import Browse from './pages/Browse'
import NewCard from './pages/NewCard'
import CardDetail from './pages/CardDetail'
import EditCard from './pages/EditCard'
import Collection from './pages/Collection'
import EditCollection from './pages/EditCollection'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <DataProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Browse />} />
          <Route path="/card/new" element={<NewCard />} />
          <Route path="/card/:id" element={<CardDetail />} />
          <Route path="/card/:id/edit" element={<EditCard />} />
          <Route path="/collection/:id" element={<Collection />} />
          <Route path="/collection/:id/edit" element={<EditCollection />} />
        </Routes>
      </BrowserRouter>
    </DataProvider>
  </React.StrictMode>,
)
