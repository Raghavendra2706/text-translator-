import React, { useState } from 'react'


function LanguageSelector({ value, onChange }) {
const languages = [
{ code: 'es', name: 'Spanish' },
{ code: 'fr', name: 'French' },
{ code: 'hi', name: 'Hindi' },
{ code: 'de', name: 'German' },
{ code: 'zh', name: 'Chinese (Simplified)' },
]
return (
<select
value={value}
onChange={e => onChange(e.target.value)}
className="border rounded p-2 w-full"
>
{languages.map(l => (
<option key={l.code} value={l.code}>{l.name}</option>
))}
</select>
)
}

export default function TranslatePage() {
const [text, setText] = useState('Hello! This app translates text using RapidAPI.')
const [target, setTarget] = useState('es')
const [translated, setTranslated] = useState('')
const [loading, setLoading] = useState(false)
const [error, setError] = useState(null)


// Replace the body/endpoint with the RapidAPI provider you use.
async function translateText() {
setLoading(true)
setError(null)
setTranslated('')
try {
// Example fetch for a typical RapidAPI translate wrapper (adjust if your host uses different fields)
const RAPIDAPI_KEY = import.meta.env.VITE_RAPIDAPI_KEY
const RAPIDAPI_HOST = import.meta.env.VITE_RAPIDAPI_HOST


if (!RAPIDAPI_KEY || !RAPIDAPI_HOST) {
throw new Error('Missing RapidAPI credentials. Add VITE_RAPIDAPI_KEY and VITE_RAPIDAPI_HOST to your .env')
}


const res = await fetch(`https://${RAPIDAPI_HOST}/language/translate/v2`, {
method: 'POST',
headers: {
'Content-Type': 'application/json',
'x-rapidapi-key': RAPIDAPI_KEY,
'x-rapidapi-host': RAPIDAPI_HOST,
},
body: JSON.stringify({
q: text,
source: 'en',
target,
}),
})


if (!res.ok) {
const txt = await res.text()
throw new Error(`API error: ${res.status} ${txt}`)
}


const data = await res.json()


// Different endpoints return different shapes. This common pattern works with Google-style translate wrappers.
// Try: data.data.translations[0].translatedText
const maybeTranslated = data?.data?.translations?.[0]?.translatedText || data?.translatedText || JSON.stringify(data)
setTranslated(maybeTranslated)
} catch (err) {
setError(err.message)
} finally {
setLoading(false)
}
}


return (
<section className="bg-white p-6 rounded-xl shadow-md">
<h1 className="text-2xl font-semibold mb-4">Text Translator</h1>


<label className="block mb-2 font-medium">Enter English text</label>
<textarea
className="w-full border rounded p-3 mb-3 h-28"
value={text}
onChange={e => setText(e.target.value)}
/>


<div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
<div className="md:col-span-2">
<label className="block mb-1">Target language</label>
<LanguageSelector value={target} onChange={setTarget} />
</div>
<div className="flex items-end">
<button
onClick={translateText}
className="w-full bg-slate-800 text-white py-2 px-4 rounded hover:opacity-95"
disabled={loading}
>
{loading ? 'Translating...' : 'Translate'}
</button>
</div>
</div>


{error && <div className="text-red-600 mb-3">Error: {error}</div>}


<label className="block mb-2 font-medium">Translated text</label>
<div className="min-h-[72px] border rounded p-3 bg-slate-50">{translated || <span className="text-slate-400">No translation yet</span>}</div>


<p className="mt-4 text-sm text-slate-500">Note: RapidAPI hosts and response shapes differ. If the translated text is not appearing, check your provider's docs and adapt the response parsing in translateText().</p>
</section>
)
}