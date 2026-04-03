'use client'
import { useContext, useEffect } from 'react'
import { TopMoviesContext } from './TopContext';
import Image from 'next/image';
import { removeStoredSearch } from '@/utils/sessionsStorage';


function BackgroudMovie() {
  const { topMoviesList, index } = useContext(TopMoviesContext);

  useEffect(() => {
    removeStoredSearch('searchStored')
  }, [])

  return (
    <div
        className='fixed top-0 left-1/2 -translate-x-1/3 sm:left-0 sm:translate-x-0 h-auto w-[200vw] sm:h-auto sm:w-screen -z-10 duration-500'
    >       
            {
              topMoviesList.map((topMovie, movieIndex) =>
              <>
                {
                  index === movieIndex ?
                  <Image 
                      src={`https://image.tmdb.org/t/p/original${topMovie.url}`}
                      width={1500}
                      height={950}
                      className={`-z-10 transition-all duration-1000 w-[150vw] opacity-0 backgroundImage`}
                      alt={topMovie.title || 'Featured movie backdrop'}
                      placeholder='empty'
                      key={movieIndex}
                      priority={true}
                  /> :
                  null
                }
              </>
              )
            }
            <div className='h-full w-full bg-gradient-to-t from-black from-5% sm:from-2% via-transparent via-80% to-transparent to-50% sm:to-40% fixed top-0 left-0 z-40'></div> 
            <div className='h-full w-full bg-gradient-to-r from-black from-[15vw] sm:from-[10vw] via-transparent via-[80vw] to-transparent to-[50vw] sm:to-[40vw] fixed top-0 left-0 z-50'></div> 
            {/* This is decoration */}
    </div>
  )
}

export default BackgroudMovie