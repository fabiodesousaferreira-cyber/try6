import Link from 'next/link'
export default function Nav(){
  return (
    <nav className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="container flex items-center justify-between py-3">
        <Link href="/" className="font-extrabold text-lg text-brand-blue">ICAM 2025</Link>
        <div className="flex gap-4">
          <Link className="navlink" href="/program">Program</Link>
          <Link className="navlink" href="/speakers">Invited Speakers</Link>
          <Link className="navlink" href="/dates">Dates</Link>
          <Link className="navlink" href="/registration">Registration</Link>
          <Link className="navlink" href="/submissions">Submissions</Link>
          <Link className="navlink" href="/sponsors">Sponsors</Link>
          <Link className="navlink" href="/faq">FAQ</Link>
          <Link className="navlink" href="/venue">Venue</Link>
          <Link className="navlink" href="/contact">Contact</Link>
        </div>
      </div>
    </nav>
  )
}
