import Image from 'next/image'
import Link from 'next/link'
import speakers from '@/data/speakers.json'
import schedule from '@/data/schedule.json'

export default function Page(){
  return (
    <main>
      <header className="hero-gradient">
        <div className="container py-14 text-center">
          <h1 className="text-5xl font-extrabold mb-2">ICAM 2025</h1>
          <p className="text-xl opacity-95">International Conference on Advanced Materials</p>
          <p className="italic opacity-95 mt-1">“Innovations in Materials for Sustainable Technologies”</p>
          <div className="mt-3"><span className="badge">Dec 15–19, 2025 • Da Nang, Vietnam</span></div>
          <div className="flex gap-3 justify-center mt-4 flex-wrap">
            <a className="btn btn-primary" href="#registration">Register</a>
            <a className="btn btn-ghost" href="#submissions">Submit Abstract</a>
            <a className="btn btn-ghost" href="/ICAM2025_Brochure.pdf" download>Download Brochure</a>
            <a className="btn btn-ghost" href="/icam2025.ics" download>Add to Calendar</a>
          </div>
        </div>
      </header>

      <div className="container -mt-8 space-y-5">

        {/* Program at a Glance */}
        <section id="program" className="card">
          <h2 className="h2">Program at a Glance</h2>
          <div className="grid md:grid-cols-2 gap-3">
            {Object.entries(schedule).map(([day, items]) => (
              <div key={day} className="border border-slate-200 rounded-xl p-3">
                <h3 className="font-semibold text-brand-blue mb-1">{day}</h3>
                <ul className="list-disc pl-5 space-y-1">{(items as string[]).map((i)=> <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        {/* Invited Speakers */}
        <section id="invited" className="card">
          <h2 className="h2">Invited Speakers</h2>
          <div className="grid md:grid-cols-2 gap-3">
            {(speakers as any[]).map((s)=>(
              <div key={s.slug} className="flex items-center gap-3 border border-slate-200 rounded-xl p-3">
                <div className="avatar">{s.initials}</div>
                <div>
                  <div className="font-bold">{s.name}</div>
                  <div className="text-slate-600">{s.affiliation}</div>
                  {s.topic && <div className="text-slate-600 text-sm"><b>Topic:</b> {s.topic}</div>}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Important Dates */}
        <section id="dates" className="card">
          <h2 className="h2">Important Dates</h2>
          <ul className="divide-y divide-slate-200">
            <li className="flex justify-between py-2"><span>Abstract Submission</span><b>Aug 31, 2025</b></li>
            <li className="flex justify-between py-2"><span>Acceptance Notification</span><b>Sep 30, 2025</b></li>
            <li className="flex justify-between py-2"><span>Full Paper Submission</span><b>Oct 31, 2025</b></li>
            <li className="flex justify-between py-2"><span>Early Registration</span><b>Nov 15, 2025</b></li>
          </ul>
        </section>

        {/* Registration */}
        <section id="registration" className="card">
          <h2 className="h2">Registration (USD)</h2>
          <div className="overflow-x-auto">
            <table className="table">
              <thead><tr><th>Type</th><th>Early</th><th>Regular</th><th>On‑site</th></tr></thead>
              <tbody>
                <tr><td>Academic</td><td>$450</td><td>$520</td><td>$580</td></tr>
                <tr><td>Student</td><td>$280</td><td>$320</td><td>$360</td></tr>
                <tr><td>Industry</td><td>$650</td><td>$720</td><td>$780</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-slate-600 mt-2">* Online payment and invoicing will be added soon.</p>
        </section>

        {/* Submissions */}
        <section id="submissions" className="card">
          <h2 className="h2">Submissions</h2>
          <p>Topics include energy materials, functional/antimicrobial coatings, nanotechnology & 2D materials, polymers & biomaterials, sustainability, and computational/AI.</p>
          <ul className="list-disc pl-5">
            <li>Abstract: 1 page (PDF)</li>
            <li>Full paper: 6–8 pages (PDF/DOCX)</li>
            <li>Poster: A0 portrait</li>
          </ul>
          <p className="mt-2"><a className="underline text-brand-blue" href="#invited">See invited speakers</a> • <a className="underline text-brand-blue" href="/ICAM2025_Brochure.pdf">Read brochure</a></p>
        </section>

        {/* Sponsors */}
        <section id="sponsors" className="card">
          <h2 className="h2">Sponsors & Partners</h2>
          <div className="grid md:grid-cols-2 gap-3">
            <div className="border border-slate-200 rounded-xl p-3"><h3 className="font-semibold text-brand-blue mb-1">Platinum</h3><p>Hitachi • BASF</p></div>
            <div className="border border-slate-200 rounded-xl p-3"><h3 className="font-semibold text-brand-blue mb-1">Gold</h3><p>AkzoNobel • Dow</p></div>
            <div className="border border-slate-200 rounded-xl p-3"><h3 className="font-semibold text-brand-blue mb-1">Academic</h3><p>Vietnam National University • University of Da Nang</p></div>
            <div className="border border-slate-200 rounded-xl p-3"><h3 className="font-semibold text-brand-blue mb-1">Societies</h3><p>Materials Research Society (MRS)</p></div>
          </div>
        </section>

        {/* Venue */}
        <section id="venue" className="card">
          <h2 className="h2">Venue & Travel</h2>
          <p>Da Nang International Convention Center • Near DAD airport • Beachfront hotels nearby.</p>
          <div className="mt-2">
            <Image className="rounded" src="/assets/danang.jpg" alt="Da Nang city" width={1200} height={800} />
          </div>
          <div className="mt-4">
            <iframe
              className="w-full rounded-2xl border border-slate-200"
              height="300"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.314!2d108.223!3d16.061">
            </iframe>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="card">
          <h2 className="h2">Contact</h2>
          <p>🌐 <b>www.icam2025.org</b> &nbsp; ✉ <b>info@icam2025.org</b></p>
        
        {/* Venue Gallery */}
        <section id="gallery" className="card">
          <h2 className="h2">Venue Gallery</h2>
          <div className="grid md:grid-cols-3 gap-3">
            <div><Image className="rounded" src="/assets/danang.jpg" alt="Da Nang skyline" width={1200} height={800} /></div>
            <div><Image className="rounded" src="/assets/danang_dragon_bridge.avif" alt="Dragon Bridge, Da Nang" width={1200} height={800} /></div>
            <div><Image className="rounded" src="/assets/danang_beach.avif" alt="Beachfront near the venue" width={1200} height={800} /></div>
          </div>
        </section>
</section>

      </div>
    </main>
  )
}
