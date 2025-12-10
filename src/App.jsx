import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import TranslatePage from './pages/TranslatePage'
import RandomPage from './pages/RandomPage'


export default function App() {
return (
<div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
<Navbar />
<main className="max-w-4xl mx-auto p-6">
<Routes>
<Route path="/" element={<TranslatePage />} />
<Route path="/random" element={<RandomPage />} />
</Routes>
</main>
</div>
)
}