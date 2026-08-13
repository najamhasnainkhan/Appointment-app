import { useState } from 'react'
import { useRouter } from 'next/router'

export default function Register() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const router = useRouter()
  async function submit(e:any) {
    e.preventDefault()
    const res = await fetch('/api/auth/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) })
    if (res.ok) router.push('/')
    else alert('error')
  }
  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-xl font-bold">Register</h1>
      <form onSubmit={submit} className="mt-4">
        <label className="block">Email <input className="border p-2 w-full" value={email} onChange={e=>setEmail(e.target.value)} /></label>
        <label className="block mt-2">Password <input type="password" className="border p-2 w-full" value={password} onChange={e=>setPassword(e.target.value)} /></label>
        <button className="mt-4 bg-blue-600 text-white px-4 py-2">Register</button>
      </form>
    </div>
  )
}
