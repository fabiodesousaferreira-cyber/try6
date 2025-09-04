export const metadata = { title: 'Sponsors • ICAM 2025' }
export default function Sponsors(){
  return (<main className="container py-6">
    <h1 className="text-3xl font-bold mb-3 text-brand-blue">Sponsors & Partners</h1>
    <div className="grid md:grid-cols-2 gap-3">
      <div className="card"><h2 className="h2">Platinum</h2><p>Hitachi • BASF</p></div>
      <div className="card"><h2 className="h2">Gold</h2><p>AkzoNobel • Dow</p></div>
      <div className="card"><h2 className="h2">Academic</h2><p>Vietnam National University • University of Da Nang</p></div>
      <div className="card"><h2 className="h2">Societies</h2><p>Materials Research Society (MRS)</p></div>
    </div>
  </main>)
}
