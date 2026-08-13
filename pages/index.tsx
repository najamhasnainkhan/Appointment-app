import Link from 'next/link'

export default function Home() {
  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold">Booking MVP</h1>
      <ul className="mt-4 list-disc pl-6">
        <li><Link href="/register">Register</Link></li>
        <li><Link href="/providers">Browse Providers</Link></li>
      </ul>
    </div>
  )
}
