import schedule from '@/data/schedule.json'
export const metadata = { title: 'Program • ICAM 2025' }
export default function Program(){
  return (<main className="container py-6">
    <h1 className="text-3xl font-bold mb-3 text-brand-blue">Program</h1>
    <div className="grid md:grid-cols-2 gap-3">
      {Object.entries(schedule).map(([day,items])=>(
        <div className="card" key={day}>
          <h2 className="h2">{day}</h2>
          <ul className="list-disc pl-5 space-y-1">{(items as string[]).map(i=><li key={i}>{i}</li>)}</ul>
        </div>
      ))}
    </div>
  </main>)
}
