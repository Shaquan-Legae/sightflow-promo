import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { HowItWorks } from './pages/HowItWorks'
import { Roi } from './pages/Roi'
import { Pricing } from './pages/Pricing'
import { BookDemo } from './pages/BookDemo'
import { Legal } from './pages/Legal'
import './styles.css'

function App() {
  return <BrowserRouter><Layout><Routes><Route path="/" element={<Home />} /><Route path="/how-it-works" element={<HowItWorks />} /><Route path="/roi" element={<Roi />} /><Route path="/pricing" element={<Pricing />} /><Route path="/book-demo" element={<BookDemo />} /><Route path="/privacy" element={<Legal />} /><Route path="/terms" element={<Legal />} /><Route path="/cookies" element={<Legal />} /><Route path="*" element={<Home />} /></Routes></Layout></BrowserRouter>
}

ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>)
