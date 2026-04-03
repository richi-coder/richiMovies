'use client'

export default function Error({ reset }) {
  return (
    <div className='fixed inset-0 bg-black flex items-center justify-center z-50'>
      <div className='text-center flex flex-col items-center gap-6'>
        <h1 className='text-4xl font-bold'>Something went wrong</h1>
        <p className='text-gray-400 text-lg'>An unexpected error occurred.</p>
        <button
          onClick={reset}
          className='bg-slate-500 px-6 py-3 text-white font-bold rounded-md hover:bg-slate-100 hover:text-slate-800 transition-all'
        >
          Try again
        </button>
      </div>
    </div>
  )
}
