'use client'

import Link from 'next/link'

export default function ProductionError({ reset }) {
  return (
    <div className='fixed inset-0 bg-black flex items-center justify-center z-50'>
      <div className='text-center flex flex-col items-center gap-6'>
        <h1 className='text-4xl font-bold'>Production not found</h1>
        <p className='text-gray-400 text-lg'>We couldn&apos;t load this production. It may have been removed or the ID is invalid.</p>
        <div className='flex gap-4'>
          <button
            onClick={reset}
            className='bg-slate-500 px-6 py-3 text-white font-bold rounded-md hover:bg-slate-100 hover:text-slate-800 transition-all'
          >
            Try again
          </button>
          <Link href='/productions'>
            <button className='bg-slate-700 px-6 py-3 text-white font-bold rounded-md hover:bg-slate-100 hover:text-slate-800 transition-all'>
              Browse productions
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}
