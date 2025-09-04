import Link from 'next/link'
import speakers from '@/data/speakers.json'
export const metadata = { title: 'Invited Speakers • ICAM 2025' }
export default function Speakers(){
  return (<main className="container py-6">
    <h1 className="text-3xl font-bold mb-3 text-brand-blue">Invited Speakers</h1>
    <div className="grid-3">
      {speakers.map(s=>(
        <Link key={s.slug} href={`/speakers/${s.slug}`} className="card flex items-center gap-3 hover:shadow-sm transition"><div className="avatar">{s.initials}</div><div><h3 className="font-bold">{s.name}</h3><p>{s.affiliation}</p><p className="text-slate-600 text-sm">{(s as any).topic}</p></div>
        </Link>
      ))}
    </div>
  </main>)
}
