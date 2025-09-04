export const metadata = { title: 'Registration • ICAM 2025' }
export default function Registration(){
  return (<main className="container py-6">
    <h1 className="text-3xl font-bold mb-3 text-brand-blue">Registration</h1>
    <div className="card overflow-x-auto">
      <table className="table">
        <thead><tr><th>Type</th><th>Early</th><th>Regular</th><th>On‑site</th></tr></thead>
        <tbody>
          <tr><td>Academic</td><td>$450</td><td>$520</td><td>$580</td></tr>
          <tr><td>Student</td><td>$280</td><td>$320</td><td>$360</td></tr>
          <tr><td>Industry</td><td>$650</td><td>$720</td><td>$780</td></tr>
        </tbody>
      </table>
      <p className="text-slate-600 mt-2">* Online payment and invoicing will be added soon.</p>
    </div>
  </main>)
}
