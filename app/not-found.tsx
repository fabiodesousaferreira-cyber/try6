import Link from 'next/link'
export default function NotFound(){
  return (<main className="container py-14 text-center">
    <h1 className="text-4xl font-bold mb-2 text-brand-blue">Page not found</h1>
    <p className="mb-4">The page you’re looking for doesn’t exist.</p>
    <Link className="btn border-slate-200" href="/">Go home</Link>
  </main>)
}
