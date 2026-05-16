import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import { DataProvider } from './store'
import Browse from './pages/Browse'
import NewCard from './pages/NewCard'
import CardDetail from './pages/CardDetail'
import Collection from './pages/Collection'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <DataProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Browse />} />
          <Route path="/card/new" element={<NewCard />} />
          <Route path="/card/:id" element={<CardDetail />} />
          <Route path="/collection/:id" element={<Collection />} />
        </Routes>
      </BrowserRouter>
    </DataProvider>
  </React.StrictMode>,
)
