import React from 'react'
import { Link, useLocation } from 'react-router-dom'


export default function Navbar() {
const loc = useLocation()
return (
<header className="bg-white shadow-sm">
<div className="max-w-6xl mx-auto flex items-center justify-between p-4">
<Link to="/" className="text-xl font-semibold text-slate-800">TranslatorApp</Link>
<nav className="space-x-3">
<Link
to="/"
className={`px-3 py-1 rounded ${loc.pathname === '/' ? 'bg-slate-100' : 'hover:bg-slate-50'}`}>
Translate
</Link>
<Link
to="/random"
className={`px-3 py-1 rounded ${loc.pathname === '/random' ? 'bg-slate-100' : 'hover:bg-slate-50'}`}>
Random Strings
</Link>
</nav>
</div>
</header>
)
}