import Link from 'next/link'

export default function NotFound() {
  return (
    <div className='fixed inset-0 bg-black flex items-center justify-center z-50'>
      <div className='text-center flex flex-col items-center gap-6'>
        <h1 className='text-6xl font-bold'>404</h1>
        <p className='text-gray-400 text-xl'>This page could not be found.</p>
        <Link href='/'>
          <button className='bg-slate-500 px-6 py-3 text-white font-bold rounded-md hover:bg-slate-100 hover:text-slate-800 transition-all'>
            Go Home
          </button>
        </Link>
      </div>
    </div>
  )
}
