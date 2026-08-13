import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'

export default function ProviderPage(){
  const router = useRouter();
  const { id } = router.query
  const [provider, setProvider] = useState<any>(null)
  useEffect(()=>{ if (!id) return; fetch(`/api/providers/${id}`).then(r=>r.json()).then(setProvider) }, [id])
  if (!provider) return <div className="p-6">Loading...</div>
  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold">{provider.name}</h1>
      <p className="text-sm">{provider.occupation} • {provider.location}</p>
      <p className="mt-2">{provider.bio}</p>
      <h3 className="mt-4 font-semibold">Availabilities</h3>
      <ul>{provider.availabilities.map((a:any)=> <li key={a.id}>Day {a.dayOfWeek}: {a.startMinutes} - {a.endMinutes}</li>)}</ul>
      <h3 className="mt-4 font-semibold">Book</h3>
      <BookingForm providerId={provider.id} />
    </div>
  )
}

function BookingForm({ providerId }:{providerId:number}){
  const [start, setStart] = useState('')
  const [end, setEnd] = useState('')
  const [memo, setMemo] = useState('')
  async function submit(e:any){
    e.preventDefault()
    const userId = Number(localStorage.getItem('userId') || 0)
    const res = await fetch('/api/appointments', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ userId, providerId, service: 'General', start, end, memo }) })
    if (res.ok) alert('Booked')
    else alert('error')
  }
  return (
    <form onSubmit={submit} className="mt-2">
      <label className="block">Start <input value={start} onChange={e=>setStart(e.target.value)} className="border p-2 w-full" placeholder="2026-01-01T10:00" /></label>
      <label className="block mt-2">End <input value={end} onChange={e=>setEnd(e.target.value)} className="border p-2 w-full" placeholder="2026-01-01T10:30" /></label>
      <label className="block mt-2">Memo <textarea value={memo} onChange={e=>setMemo(e.target.value)} className="border p-2 w-full" /></label>
      <button className="mt-2 bg-green-600 text-white px-4 py-2">Request</button>
    </form>
  )
}
