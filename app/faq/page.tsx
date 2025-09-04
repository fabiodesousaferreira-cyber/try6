export const metadata = { title: 'FAQ • ICAM 2025' }
const QA = [
  ['Do I need a visa for Vietnam?','Please check official guidance; many countries can obtain e‑visa online.'],
  ['Will there be travel grants?','A limited number for students—details soon.'],
  ['Certificate of attendance?','Yes, available after the conference.']
]
export default function FAQ(){
  return (<main className="container py-6">
    <h1 className="text-3xl font-bold mb-3 text-brand-blue">FAQ</h1>
    <div className="space-y-3">
      {QA.map(([q,a])=>(<div key={q} className="card"><h2 className="font-bold text-brand-blue">{q}</h2><p className="mt-1">{a}</p></div>))}
    </div>
  </main>)
}
