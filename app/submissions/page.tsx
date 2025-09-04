export const metadata = { title: 'Submissions • ICAM 2025' }
export default function Submissions(){
  return (<main className="container py-6">
    <h1 className="text-3xl font-bold mb-3 text-brand-blue">Submissions</h1>
    <div className="card space-y-2">
      <p>Topics include energy materials, functional/antimicrobial coatings, nanotechnology & 2D materials, polymers & biomaterials, sustainability, and computational/AI.</p>
      <ul className="list-disc pl-5">
        <li>Abstract: 1 page (PDF)</li>
        <li>Full paper: 6–8 pages (PDF/DOCX)</li>
        <li>Poster: A0 portrait</li>
      </ul>
      <a className="inline-block mt-2 underline text-brand-blue" href="#">Submit via EasyChair (coming soon)</a>
    </div>
  </main>)
}
