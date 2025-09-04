export const metadata = { title: 'Important Dates • ICAM 2025' }
export default function Dates(){
  return (<main className="container py-6">
    <h1 className="text-3xl font-bold mb-3 text-brand-blue">Important Dates</h1>
    <div className="card">
      <ul className="divide-y divide-slate-200">
        <li className="flex justify-between py-2"><span>Abstract Submission</span><b>Aug 31, 2025</b></li>
        <li className="flex justify-between py-2"><span>Acceptance Notification</span><b>Sep 30, 2025</b></li>
        <li className="flex justify-between py-2"><span>Full Paper Submission</span><b>Oct 31, 2025</b></li>
        <li className="flex justify-between py-2"><span>Early Registration</span><b>Nov 15, 2025</b></li>
      </ul>
    </div>
  </main>)
}
