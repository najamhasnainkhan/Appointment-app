import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function ProvidersPage() {
  const [providers, setProviders] = useState<any[]>([])
  useEffect(()=>{ fetch('/api/providers').then(r=>r.json()).then(setProviders) }, [])
  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold">Providers</h1>
      <ul className="mt-4 space-y-4">
        {providers.map(p=> (
          <li key={p.id} className="border p-4">
            <h2 className="font-semibold">{p.name} <span className="text-sm">({p.occupation})</span></h2>
            <p>{p.specialties}</p>
            <Link href={`/providers/${p.id}`} className="text-blue-600">View</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
