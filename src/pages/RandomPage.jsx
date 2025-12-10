import React, { useState, useCallback, useEffect } from 'react'


function generateRandomString(length = 8) {
// simple random alpha string
const chars = 'abcdefghijklmnopqrstuvwxyz'
let out = ''
for (let i = 0; i < length; i++) out += chars[Math.floor(Math.random() * chars.length)]
return out
}


export default function RandomPage() {
const [length, setLength] = useState(8)
const [value, setValue] = useState('')


// useCallback wraps the generator so references are stable
const generate = useCallback(() => {
setValue(generateRandomString(Number(length) || 8))
}, [length])


// useEffect to auto-generate once on mount
useEffect(() => {
generate()
// note: generate is stable because it depends on length; we intentionally call it on mount and when length changes
}, [generate])

return (
<section className="bg-white p-6 rounded-xl shadow-md">
<h1 className="text-2xl font-semibold mb-4">Random String Generator</h1>


<div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3 items-end">
<div>
<label className="block mb-1">Length</label>
<input
type="number"
min={1}
value={length}
onChange={e => setLength(e.target.value)}
className="w-full border rounded p-2"
/>
</div>
<div className="sm:col-span-2">
<label className="block mb-1">Generated string</label>
<div className="flex gap-3">
<input readOnly value={value} className="flex-1 border rounded p-2 bg-slate-50" />
<button onClick={generate} className="px-4 py-2 bg-indigo-600 text-white rounded">Generate</button>
<button onClick={() => { navigator.clipboard?.writeText(value) }} className="px-4 py-2 bg-slate-200 rounded">Copy</button>
</div>
</div>
</div>


<p className="text-sm text-slate-500">This component demonstrates <code>useState</code>, <code>useCallback</code> and <code>useEffect</code>. The generate function is memoized with useCallback and automatically runs when the length changes.</p>
</section>
)
}