import Image from 'next/image'
export const metadata = { title: 'Venue • ICAM 2025' }
export default function Venue(){
  return (<main className="container py-6">
    <h1 className="text-3xl font-bold mb-3 text-brand-blue">Venue</h1>
    <div className="card">
      <p>Da Nang International Convention Center. Near DAD airport with easy access to beachfront hotels.</p>
      <div className="mt-2">
        <Image className="rounded" src="/assets/danang.jpg" alt="Da Nang city" width={1200} height={800} />
      </div>
      <div className="mt-4">
        <iframe className="w-full rounded-2xl border border-slate-200" height="300" loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.314!2d108.223!3d16.061">
        </iframe>
      </div>
    </div>
  </main>)
}
